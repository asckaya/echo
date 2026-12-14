import { Link, useParams } from '@tanstack/react-router'
import { Calendar, ChevronLeft, Folder, Tag } from 'lucide-react'
import React from 'react'

import { TerminalEntrance } from '@/components/animations/TerminalEntrance'
import { Badge } from '@/components/ui/badge'
import { Clock } from '@/components/ui/Clock'
import { TerminalShell } from '@/components/ui/TerminalShell'
import { useColorMode } from '@/hooks/useColorMode'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { useActiveTheme } from '@/themes'

const fmtDate = (v?: string) => {
  if (!v) return ''
  const d = new Date(v)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
}

export const PostPage: React.FC = () => {
  const { postId } = useParams({ from: '/articles/$postId' })
  const { colorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const { t } = useT()
  const { articles, siteOwner } = useLocalizedData()

  const post = articles.find((a) => a.slug === postId)

  const theme = useActiveTheme()
  const categoryColors = theme.articleCategoryColors

  if (!post) {
    return (
      <div
        className="min-h-screen py-8 w-full transition-colors duration-300 flex items-center justify-center"
        style={{ backgroundColor: isDark ? '#111827' : '#f9fafb' }}
      >
        <div className="max-w-md w-full px-4">
          <TerminalShell headerRight={<Clock />} title="404 Not Found">
            <div className="p-6 text-center">
              <h1 className="text-xl font-mono font-bold mb-2 text-t-highlight!">err: post_not_found</h1>
              <p className="text-xs font-mono mb-6 text-t-secondary!">
                The specified article does not exist or is not available.
              </p>
              <Link
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs border rounded-md transition-all duration-150 no-underline border-t-border! text-t-command!"
                to="/"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>cd ..</span>
              </Link>
            </div>
          </TerminalShell>
        </div>
      </div>
    )
  }

  const ct = categoryColors[post.category]
  const PostContent = post.Content

  return (
    <div
      className="min-h-screen py-8 w-full transition-colors duration-300"
      style={{ backgroundColor: isDark ? '#111827' : '#f9fafb' }}
    >
      <div className="flex flex-col gap-6 max-w-4xl mx-auto px-2 md:px-4">
        <TerminalEntrance path={`post/${postId}`}>
          <div className="mb-4">
            <Link
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs border rounded-md transition-all duration-150 no-underline bg-t-bg! border-t-border! text-t-command!"
              to="/articles"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>cd ../articles</span>
            </Link>
          </div>

          <TerminalShell
            bodyClassName="p-6 md:p-8"
            headerRight={<Clock />}
            title={`cat articles/${postId}.md`}
            touchBar={
              <div className="flex items-center gap-2 text-xs font-mono text-t-secondary!">
                <span className="font-bold text-t-prompt!">{siteOwner.terminalUsername}</span>
                <span>/articles/{postId}.md</span>
              </div>
            }
          >
            <article className="prose dark:prose-invert max-w-none font-mono">
              <div className="border-b border-dashed pb-6 mb-6 border-t-border!">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-4 text-t-text!">
                  {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-t-secondary!">
                  {post.date && (
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-t-highlight!" />
                      <span>{fmtDate(post.date)}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5">
                    <Folder className="w-3.5 h-3.5 text-t-command!" />
                    <span
                      className="px-1.5 py-0.5 rounded-sm text-[10px] font-bold uppercase"
                      style={{
                        backgroundColor: ct.bg(isDark),
                        color: ct.fg(isDark),
                      }}
                    >
                      {t(`categoryLabel.${post.category}`)}
                    </span>
                  </div>

                  {post.tags.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-t-info!" />
                      <div className="flex flex-wrap gap-1">
                        {post.tags.map((tag) => (
                          <Badge
                            className="text-[10px] py-0 px-1 border-none font-normal text-t-secondary!"
                            key={tag}
                            style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)' }}
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-sm md:text-base leading-relaxed break-words font-sans prose dark:prose-invert">
                {PostContent ? <PostContent /> : <p className="italic opacity-80">{post.summary}</p>}
              </div>
            </article>
          </TerminalShell>
        </TerminalEntrance>
      </div>
    </div>
  )
}
