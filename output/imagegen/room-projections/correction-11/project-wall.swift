import Foundation
import CoreGraphics
import ImageIO

guard CommandLine.arguments.count == 3 || CommandLine.arguments.count == 4 else {
    fatalError("Usage: project-wall source.pam destination.png [room-preview.png]")
}
let input = try Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]))
guard let headerEnd = input.range(of: Data("ENDHDR\n".utf8)) else {
    fatalError("Expected a PAM image")
}
let header = String(decoding: input[..<headerEnd.lowerBound], as: UTF8.self)
var fields: [String: String] = [:]
for line in header.split(separator: "\n").dropFirst() {
    let parts = line.split(maxSplits: 1, whereSeparator: { $0 == " " })
    if parts.count == 2 { fields[String(parts[0])] = String(parts[1]) }
}
guard let sourceWidth = Int(fields["WIDTH"] ?? ""),
      let sourceHeight = Int(fields["HEIGHT"] ?? ""),
      let depth = Int(fields["DEPTH"] ?? ""), depth == 3 || depth == 4 else {
    fatalError("Unsupported PAM header")
}
let source = Array(input[headerEnd.upperBound...])
let width = 1024
let height = 1536
let topRatio = 0.12
let bottomRatio = 0.77
let backSpan = bottomRatio - topRatio
var output = [UInt8](repeating: 0, count: width * height * 4)

// Inverse homography onto (0,.12), (1,0), (1,1), (0,.77).
for y in 0..<height {
    for x in 0..<width {
        let destinationX = (Double(x) + 0.5) / Double(width)
        let destinationY = (Double(y) + 0.5) / Double(height)
        let u = destinationX / (backSpan + (1 - backSpan) * destinationX)
        let denominator = 1 - (1 - backSpan) * u
        let v = (destinationY * denominator + topRatio * u - topRatio) / backSpan
        guard u >= 0, u <= 1, v >= 0, v <= 1 else { continue }
        let sampleX = u * Double(sourceWidth - 1)
        let sampleY = v * Double(sourceHeight - 1)
        let x0 = Int(sampleX)
        let y0 = Int(sampleY)
        let x1 = min(x0 + 1, sourceWidth - 1)
        let y1 = min(y0 + 1, sourceHeight - 1)
        let fx = sampleX - Double(x0)
        let fy = sampleY - Double(y0)
        let destination = (y * width + x) * 4
        for channel in 0..<3 {
            let a = Double(source[(y0 * sourceWidth + x0) * depth + channel])
            let b = Double(source[(y0 * sourceWidth + x1) * depth + channel])
            let c = Double(source[(y1 * sourceWidth + x0) * depth + channel])
            let d = Double(source[(y1 * sourceWidth + x1) * depth + channel])
            let value = (a * (1-fx) + b * fx) * (1-fy) + (c * (1-fx) + d * fx) * fy
            output[destination + channel] = UInt8(max(0, min(255, Int(value.rounded()))))
        }
        output[destination + 3] = 255
    }
}

func savePNG(_ bytes: [UInt8], width: Int, height: Int, path: String) {
let pixels = Data(bytes)
guard let provider = CGDataProvider(data: pixels as CFData),
      let colorSpace = CGColorSpace(name: CGColorSpace.sRGB),
      let image = CGImage(
          width: width, height: height,
          bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: width * 4,
          space: colorSpace,
          bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.last.rawValue),
          provider: provider, decode: nil,
          shouldInterpolate: false, intent: .defaultIntent
      ),
      let destination = CGImageDestinationCreateWithURL(
          URL(fileURLWithPath: path) as CFURL,
          "public.png" as CFString, 1, nil
      ) else { fatalError("Cannot create output image") }
CGImageDestinationAddImage(destination, image, nil)
guard CGImageDestinationFinalize(destination) else { fatalError("Cannot write output image") }
}
savePNG(output, width: width, height: height, path: CommandLine.arguments[2])
print("Exact right-wall projection saved: \(width)x\(height), top=12%, bottom=77%")

if CommandLine.arguments.count == 4 {
    let previewWidth = 1200
    let previewHeight = 900
    let rearWidth = 996
    let rearTop = 108
    let rearBottom = 693
    var preview = [UInt8](repeating: 255, count: previewWidth * previewHeight * 4)
    for y in 0..<previewHeight {
        for x in 0..<previewWidth {
            let destination = (y * previewWidth + x) * 4
            if x < rearWidth && y >= rearTop && y < rearBottom {
                let sx = min(sourceWidth-1, Int((Double(x)+0.5)/Double(rearWidth)*Double(sourceWidth)))
                let sy = min(sourceHeight-1, Int((Double(y-rearTop)+0.5)/Double(rearBottom-rearTop)*Double(sourceHeight)))
                for channel in 0..<3 {
                    preview[destination+channel] = source[(sy*sourceWidth+sx)*depth+channel]
                }
            } else if x >= rearWidth {
                let sx = min(width-1, Int((Double(x-rearWidth)+0.5)/Double(previewWidth-rearWidth)*Double(width)))
                let sy = min(height-1, Int((Double(y)+0.5)/Double(previewHeight)*Double(height)))
                let pixel = (sy*width+sx)*4
                if output[pixel+3] != 0 {
                    for channel in 0..<3 { preview[destination+channel] = output[pixel+channel] }
                }
            }
        }
    }
    savePNG(preview, width: previewWidth, height: previewHeight, path: CommandLine.arguments[3])
    print("Room seam preview saved")
}
