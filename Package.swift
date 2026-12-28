// swift-tools-version: 5.9
import PackageDescription
let package = Package(
    name: "AtlanteKit",
    platforms: [.iOS(.v15), .macOS(.v12)],
    products: [.library(name: "AtlanteKit", targets: ["AtlanteKit"])],
    targets: [
        .target(name: "AtlanteKit"),
        .testTarget(name: "AtlanteKitTests", dependencies: ["AtlanteKit"], resources: [.copy("Fixtures/catalog.json")])
    ]
)
