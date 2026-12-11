import { Button } from '../../components/ui/Button'
import { getLesson } from '../../data/lessons'
import { hrefs } from '../../lib/hashRoute'
import { LessonPage } from './LessonPage'

/** Looks up the lesson named in the URL, or shows a friendly "not found". */
export function LessonRoute({ lessonId }: { lessonId: string }) {
  const lesson = getLesson(lessonId)

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight">Lesson not found</h1>
        <p className="mt-3 text-lg text-ink-muted">
          We couldn&rsquo;t find that lesson. It may have moved, or the link may be mistyped.
        </p>
        <div className="mt-8">
          <Button href={hrefs.dashboard}>Back to dashboard</Button>
        </div>
      </div>
    )
  }

  // `key` makes React start a brand-new LessonPage if the lesson id changes.
  return <LessonPage key={lesson.id} lesson={lesson} />
}
