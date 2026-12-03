/**
 * Captions for clips from their media's transcript, transcribing first when the media has
 * none (the same steps as the timeline's Generate captions). Used by Edit with Alu.
 */

import { mediaTranscriptionService } from './media-transcription-service'
import { runMediaTranscriptionJob } from './media-transcription-runner'
import { getDefaultMediaTranscriptionModel } from '../transcription/registry'

export const transcriptCaptions = {
  getTranscript: (mediaId: string) => mediaTranscriptionService.getTranscript(mediaId),

  /** Caption these clips of one media; the number of clips captioned, or null when transcription was cancelled. */
  async captionClips(mediaId: string, clipIds: string[]): Promise<number | null> {
    if (!(await mediaTranscriptionService.getTranscript(mediaId))) {
      const job = await runMediaTranscriptionJob(mediaId, {
        model: getDefaultMediaTranscriptionModel(),
      })
      if (job.status === 'cancelled') return null
    }
    const result = await mediaTranscriptionService.enableTranscriptCaptions(mediaId, { clipIds })
    return result.updatedClipCount
  },
}
