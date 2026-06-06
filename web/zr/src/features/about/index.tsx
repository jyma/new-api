/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useQuery } from '@tanstack/react-query'
import { Construction, Phone, MessageCircle, Mail, Globe, Award, Zap, Shield, Users, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Markdown } from '@/components/ui/markdown'
import { Skeleton } from '@/components/ui/skeleton'
import { PublicLayout } from '@/components/layout'
import { getAboutContent } from './api'

function isValidUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function isLikelyHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value)
}

function EmptyAboutState() {
  const currentYear = new Date().getFullYear()

  return (
    <div className='min-h-[60vh] p-8'>
      <div className='mx-auto max-w-4xl'>
        <div className='mb-12 text-center'>
          <div className='mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10'>
            <Globe className='h-10 w-10 text-primary' />
          </div>
          <h1 className='mb-4 text-3xl font-bold tracking-tight'>上海致融信息科技有限公司</h1>
          <p className='max-w-2xl mx-auto text-lg text-muted-foreground'>
            深耕算力、电力与人工智能领域，重磅推出 Best Token 聚合平台——致力于打造最便宜、最稳定、最智能的一站式聚合服务。
          </p>
        </div>

        <div className='mb-12'>
          <h2 className='mb-6 text-xl font-semibold text-center'>我们的核心优势</h2>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            <div className='group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg'>
              <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                <Award className='h-6 w-6 text-primary' />
              </div>
              <h3 className='mb-2 font-semibold'>极致性价比</h3>
              <p className='text-sm text-muted-foreground'>全网最优定价，降低客户使用成本</p>
            </div>
            <div className='group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg'>
              <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10'>
                <Zap className='h-6 w-6 text-accent' />
              </div>
              <h3 className='mb-2 font-semibold'>高可用稳定</h3>
              <p className='text-sm text-muted-foreground'>毫秒级响应，99.99%服务可靠性</p>
            </div>
            <div className='group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg'>
              <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                <Shield className='h-6 w-6 text-primary' />
              </div>
              <h3 className='mb-2 font-semibold'>智能调度</h3>
              <p className='text-sm text-muted-foreground'>AI驱动算力/电力资源优化，效率提升30%+</p>
            </div>
            <div className='group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg'>
              <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10'>
                <Globe className='h-6 w-6 text-accent' />
              </div>
              <h3 className='mb-2 font-semibold'>全球覆盖</h3>
              <p className='text-sm text-muted-foreground'>多节点部署，服务全球客户</p>
            </div>
            <div className='group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg'>
              <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                <Clock className='h-6 w-6 text-primary' />
              </div>
              <h3 className='mb-2 font-semibold'>7×24h专业支持</h3>
              <p className='text-sm text-muted-foreground'>本地化团队，快速响应需求</p>
            </div>
            <div className='group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg'>
              <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10'>
                <Users className='h-6 w-6 text-accent' />
              </div>
              <h3 className='mb-2 font-semibold'>合作伙伴招募</h3>
              <p className='text-sm text-muted-foreground'>面向全球寻找技术集成、渠道代理、生态共建伙伴</p>
            </div>
          </div>
        </div>

        <div className='mb-12 rounded-xl border bg-gradient-to-br from-primary/5 to-accent/5 p-8 text-center'>
          <h2 className='mb-4 text-xl font-semibold'>携手推进智能算力普惠未来</h2>
          <p className='mb-6 text-muted-foreground'>
            我们正面向全球寻找合作伙伴（技术集成、渠道代理、生态共建），共同推动AI算力服务的普及与发展。
          </p>
          <div className='inline-flex items-center gap-2 rounded-full border bg-card px-6 py-3 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground'>
            <MessageCircle className='h-4 w-4' />
            立即联系合作
          </div>
        </div>

        <div className='rounded-xl border bg-card/50 p-8'>
          <h2 className='mb-6 text-xl font-semibold text-center'>联系方式</h2>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-3'>
            <div className='flex flex-col items-center text-center'>
              <div className='mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10'>
                <MessageCircle className='h-6 w-6 text-green-500' />
              </div>
              <h3 className='mb-1 font-medium'>微信</h3>
              <div className='mb-2 flex h-24 w-24 items-center justify-center rounded-lg bg-muted'>
                <span className='text-xs text-muted-foreground'>微信二维码</span>
              </div>
              <a href='#' className='text-sm text-primary hover:underline'>
                扫码添加微信
              </a>
            </div>
            <div className='flex flex-col items-center text-center'>
              <div className='mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/10'>
                <MessageCircle className='h-6 w-6 text-blue-500' />
              </div>
              <h3 className='mb-1 font-medium'>QQ</h3>
              <div className='mb-2 flex h-24 w-24 items-center justify-center rounded-lg bg-muted'>
                <span className='text-xs text-muted-foreground'>QQ二维码</span>
              </div>
              <a href='#' className='text-sm text-primary hover:underline'>
                扫码添加QQ
              </a>
            </div>
            <div className='flex flex-col items-center text-center'>
              <div className='mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10'>
                <Phone className='h-6 w-6 text-primary' />
              </div>
              <h3 className='mb-1 font-medium'>电话</h3>
              <p className='mb-4 text-lg font-semibold'>400-888-8888</p>
              <a href='tel:4008888888' className='inline-flex items-center gap-1 text-sm text-primary hover:underline'>
                <Phone className='h-3 w-3' />
                立即拨打
              </a>
            </div>
          </div>
          <div className='mt-6 flex justify-center'>
            <a href='mailto:contact@zhirong.tech' className='inline-flex items-center gap-2 text-primary hover:underline'>
              <Mail className='h-4 w-4' />
              contact@zhirong.tech
            </a>
          </div>
        </div>

        <div className='mt-8 text-center text-sm text-muted-foreground'>
          <p>© {currentYear} 上海致融信息科技有限公司 版权所有</p>
        </div>
      </div>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: getAboutContent,
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isValidUrl(rawContent)
  const isHtml = hasContent && !isUrl && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout>
        <EmptyAboutState />
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className='mx-auto max-w-6xl px-4 py-8'>
        {isHtml ? (
          <div
            className='prose prose-neutral dark:prose-invert max-w-none'
            dangerouslySetInnerHTML={{ __html: rawContent }}
          />
        ) : (
          <Markdown className='prose-neutral dark:prose-invert max-w-none'>
            {rawContent}
          </Markdown>
        )}
      </div>
    </PublicLayout>
  )
}
