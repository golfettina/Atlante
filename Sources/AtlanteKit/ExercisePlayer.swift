import AVFoundation
import AVKit
import SwiftUI

/// A looping, muted-by-default player for Atlante's rendered MP4 animations.
@MainActor
public final class ExercisePlayback: ObservableObject {
    public let player = AVQueuePlayer()
    private var looper: AVPlayerLooper?
    @Published public private(set) var errorMessage: String?
    private var observation: NSKeyValueObservation?

    public init() {}

    public func load(_ url: URL, autoplay: Bool = true, muted: Bool = true) {
        stop()
        errorMessage = nil
        player.isMuted = muted
        let item = AVPlayerItem(url: url)
        observation = item.observe(\.status, options: [.initial, .new]) { [weak self] item, _ in
            if item.status == .failed {
                let message = item.error?.localizedDescription ?? "Video unavailable."
                Task { @MainActor in self?.errorMessage = message }
            }
        }
        looper = AVPlayerLooper(player: player, templateItem: item)
        if autoplay { player.play() }
    }

    public func stop() {
        observation?.invalidate()
        observation = nil
        player.pause()
        looper?.disableLooping()
        looper = nil
        player.removeAllItems()
    }
    public func pause() { player.pause() }
    public func play() { player.play() }
    public func setSpeed(_ speed: Float) {
        guard speed.isFinite, speed > 0 else { return }
        player.rate = speed
    }
}

@MainActor
public struct ExercisePlayer: View {
    private let url: URL
    private let name: String
    private let autoplay: Bool
    private let muted: Bool
    @StateObject private var playback = ExercisePlayback()

    public init(_ exercise: Exercise, library: ExerciseLibrary, autoplay: Bool = true, muted: Bool = true) {
        self.url = library.videoURL(for: exercise)
        self.name = exercise.name
        self.autoplay = autoplay
        self.muted = muted
    }

    public var body: some View {
        VideoPlayer(player: playback.player)
            .aspectRatio(16.0 / 9.0, contentMode: .fit)
            .accessibilityLabel(name + " demonstration")
            .overlay {
                if let error = playback.errorMessage {
                    Text(error).font(.footnote).padding().background(.regularMaterial)
                }
            }
            .task(id: url) { playback.load(url, autoplay: autoplay, muted: muted) }
            .onDisappear { playback.stop() }
    }
}
