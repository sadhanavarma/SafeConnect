import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Backpack,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
} from 'lucide-react'
import { LEARNING_CATEGORIES } from '../data/homeData'

const CATEGORY_ICONS = {
  Backpack,
  GraduationCap,
  BriefcaseBusiness,
}

function LearningPreviewSection() {
  return (
    <section className="h-full bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-purple-900">
                Explore Safety Learning
              </h2>
              <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
                Short, practical guides and interactive awareness for every stage.
              </p>
            </div>
          </div>

          <Link
            to="/learning"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors"
          >
            View All Learning
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {LEARNING_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName] || BookOpen
            return (
              <Link
                key={category.id}
                to={category.to}
                className="group rounded-2xl bg-lavender-50/70 border border-lavender-200 p-4 hover:bg-white hover:border-purple-400 hover:-translate-y-1 hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`h-12 w-12 rounded-2xl ${category.accentBg} ${category.accentText} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-purple-900 group-hover:text-purple-700">
                    {category.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-purple-600 mt-0.5">
                    {category.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-navy-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-lavender-200/80 flex flex-wrap gap-1.5">
                  {category.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-full bg-white border border-lavender-200 text-[10px] font-medium text-navy-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default LearningPreviewSection
