import { Mascot } from '../../components/mascot/Mascot'
import { Button } from '../../components/ui/Button'
import { ArrowRightIcon, FlameIcon, GiftIcon, StarIcon } from '../../components/ui/icons'
import { LevelBadge } from '../../components/ui/LevelBadge'
import { Panel } from '../../components/ui/Panel'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { TamilText } from '../../components/ui/TamilText'
import { GoalList } from '../rewards/GoalList'
import { allLessons, continueTarget, isLessonDone } from '../learner/curriculum'
import {
  currentStreak,
  getAchievements,
  getDailyQuests,
  levelFor,
  streakStatus,
} from '../learner/progress'
import { useLearner } from '../learner/useLearner'
import { hrefs } from '../../lib/hashRoute'

/** Home: greeting from the elephant, what to do next, and today's goals. */
export function HomeScreen() {
  const { state, today } = useLearner()
  const level = levelFor(state.xp)
  const streak = currentStreak(state, today)
  const status = streakStatus(state, today)
  const target = continueTarget(state)
  const lessons = allLessons()
  const doneCount = lessons.filter(({ lesson }) => isLessonDone(state, lesson.id)).length
  const isNew = state.xp === 0 && doneCount === 0
  const nextReward = getAchievements(state, today).find((a) => a.available && !a.unlocked)

  const message = isNew
    ? `I’m ${state.companionName}! Want to learn the Tamil vowels together?`
    : status === 'done-today'
      ? 'Great learning today! Come back tomorrow, or keep practicing.'
      : status === 'keep-going'
        ? `Welcome back! Learn today to keep your ${streak}-day streak going.`
        : 'Welcome back! Ready for a little Tamil?'

  const ctaLabel = !target
    ? 'See the journey'
    : target.isReplay
      ? 'Practice again'
      : isNew
        ? `Start Lesson ${target.lesson.number}`
        : 'Continue learning'

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <Panel tone="sunshine" className="overflow-hidden p-5 sm:p-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          <Mascot
            animated
            expression={status === 'done-today' ? 'cheer' : isNew ? 'curious' : 'happy'}
            outfit={state.outfit}
            label={`${state.companionName}, your elephant companion`}
            className="h-44 w-44 shrink-0 sm:h-56 sm:w-56"
          />
          <div className="w-full min-w-0 flex-1">
            <h1 className="flex flex-wrap items-baseline gap-x-3 text-4xl font-black tracking-tight sm:text-5xl">
              <TamilText>வணக்கம்</TamilText>
              <span className="text-2xl text-accent sm:text-3xl">vanakkam!</span>
            </h1>
            <SpeechBubble tail="bottom" className="mt-4 sm:mt-5">
              {message}
            </SpeechBubble>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={target ? hrefs.lesson(target.lesson.id) : hrefs.learn}>
                {ctaLabel} <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Button>
              <Button href={hrefs.learn} variant="secondary">
                See the journey
              </Button>
            </div>
          </div>
        </div>
      </Panel>

      {/* Level, streak, XP */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Panel tone="periwinkle" className="flex items-center gap-4 p-4">
          <LevelBadge level={level.level} />
          <div className="min-w-0 flex-1">
            <p className="font-extrabold">
              Level {level.level} <span className="text-ink-muted">· {level.title}</span>
            </p>
            <ProgressBar
              value={level.progress}
              tone="periwinkle"
              label={`Progress to level ${level.level + 1}`}
              valueText={level.next ? `${level.xpIntoLevel} of ${level.xpSpan} XP` : 'Top level'}
              className="mt-2 h-3"
            />
            <p className="mt-1 text-xs font-bold text-ink-muted">
              {level.next
                ? `${level.next.xp - state.xp} XP to Level ${level.next.level}`
                : 'Top level for now'}
            </p>
          </div>
        </Panel>
        <Panel tone="coral" className="flex items-center gap-4 p-4">
          <FlameIcon className="h-12 w-12 shrink-0 text-accent" />
          <div>
            <p className="text-3xl leading-none font-black">{streak}</p>
            <p className="font-extrabold">day streak</p>
            <p className="text-xs font-bold text-ink-muted">
              {status === 'done-today'
                ? 'Done for today. Nice!'
                : status === 'keep-going'
                  ? 'Learn today to keep it going'
                  : 'Learn today to start one'}
            </p>
          </div>
        </Panel>
        <Panel tone="sunshine" className="flex items-center gap-4 p-4">
          <StarIcon className="h-12 w-12 shrink-0 text-secondary" />
          <div>
            <p className="text-3xl leading-none font-black">{state.xp}</p>
            <p className="font-extrabold">total XP</p>
            <p className="text-xs font-bold text-ink-muted">Earned by answering questions</p>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Daily quests */}
        <section aria-labelledby="home-quests">
          <h2 id="home-quests" className="mb-3 text-2xl font-black">
            Today&rsquo;s quests
          </h2>
          <GoalList goals={getDailyQuests(state, today)} kind="daily" tone="mint" />
        </section>

        <div className="space-y-6">
          {/* Current goal */}
          <Panel tone="mint" className="p-5">
            <p className="text-sm font-extrabold tracking-wide text-mint-ink uppercase">
              Your goal
            </p>
            <h2 className="mt-1 text-xl font-black">Finish Module 0: Tamil Script Foundations</h2>
            <ProgressBar
              value={lessons.length ? doneCount / lessons.length : 0}
              tone="mint"
              label="Module 0 progress"
              valueText={`${doneCount} of ${lessons.length} available lessons done`}
              className="mt-3 h-4"
            />
            <p className="mt-2 text-sm font-bold text-ink-muted">
              {doneCount} of {lessons.length} available lesson{lessons.length === 1 ? '' : 's'} done.
              More are on the way.
            </p>
          </Panel>

          {/* Next reward */}
          <Panel tone="periwinkle" className="p-5">
            <p className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-periwinkle-ink uppercase">
              <GiftIcon className="h-5 w-5" /> Next reward
            </p>
            {nextReward ? (
              <>
                <h2 className="mt-1 text-xl font-black">{nextReward.def.title}</h2>
                <p className="text-ink-muted">{nextReward.def.description}</p>
                <ProgressBar
                  value={nextReward.current / nextReward.goal}
                  tone="periwinkle"
                  label={`${nextReward.def.title} progress`}
                  valueText={`${nextReward.current} of ${nextReward.goal}`}
                  className="mt-3 h-3"
                />
                <p className="mt-3">
                  <a href={hrefs.rewards} className="font-extrabold underline underline-offset-4">
                    See all rewards
                  </a>
                </p>
              </>
            ) : (
              <p className="mt-1 font-bold">
                You&rsquo;ve earned every reward available right now. New ones arrive with new
                lessons!
              </p>
            )}
          </Panel>
        </div>
      </div>
    </div>
  )
}
