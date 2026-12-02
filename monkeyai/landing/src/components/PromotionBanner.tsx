import { translator, type Messages } from "@/i18n/translate"
import { ArrowRight, ArrowUpRight, Megaphone, X } from "lucide-react"
import { Dialog } from "radix-ui"
import { Button, ButtonLink } from "@/components/ui/button"
import { promotion } from "@/lib/promotion"

const previewCoupon = "US$200 coupon for compute services"

export function PromotionBanner({ messages, previewConsultHref }: { messages: Messages; previewConsultHref?: string }) {
  const t = translator(messages)
  const isPreview = Boolean(previewConsultHref)
  const label = isPreview ? "Exclusively for businesses" : t(promotion.label)
  const banner = isPreview ? previewCoupon : t(promotion.banner)
  const details = t("查看详情")
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="promotion-banner" aria-label={isPreview ? `${label}: ${banner}. ${details}` : banner}>
          <span className="promotion-banner-inner">
            <span className="promotion-banner-label"><Megaphone aria-hidden="true" />{label}</span>
            <span className="promotion-banner-copy">{isPreview && <span className="promotion-banner-mobile-label">{label}</span>}{banner}</span>
            <span className="promotion-banner-action">{details}<ArrowRight aria-hidden="true" /></span>
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="promotion-overlay" />
        <Dialog.Content className="promotion-dialog">
          <Dialog.Title className="promotion-title">{isPreview ? previewCoupon : t(promotion.title)}</Dialog.Title>
          <Dialog.Description className="promotion-description">
            {isPreview ? (
              <>This offer is exclusively for businesses. Contact sales to learn about eligibility and how to claim the coupon.
                <small className="promotion-note">
                  The coupon is issued by <a href={promotion.cloud.href} target="_blank" rel="noopener noreferrer">Baizhi Cloud</a> and gives you US$200 off a purchase of US$400 or more.
                </small>
              </>
            ) : (
              <>{t(promotion.description)}
                <small className="promotion-note">{!messages && '补贴以'}<a href={promotion.cloud.href} target="_blank" rel="noopener noreferrer">{t(promotion.cloud.label)}</a>{messages ? ' · ' : '「'}{t(promotion.coupon)}{!messages && '」优惠券形式发放。'}</small>
              </>
            )}
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon" className="promotion-close" aria-label={t("关闭活动详情")}>
              <X aria-hidden="true" />
            </Button>
          </Dialog.Close>
          <div className="promotion-actions">
            <Dialog.Close asChild>
              <ButtonLink href={previewConsultHref ?? promotion.link.href} target="_blank" rel="noopener noreferrer">
                {isPreview ? "Contact sales" : t(promotion.link.label)}<ArrowUpRight aria-hidden="true" />
              </ButtonLink>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
