import type { AdPreviewData, GenerateAdRequest } from '@/types/ad-api'
import { DEFAULT_CTA_BY_GOAL } from '@/lib/options'

/**
 * Deterministic mock copy built from the /generate-ad request. A tone mentioning
 * Urdu or Arabic returns copy in that language (to demo right-to-left rendering).
 */
export function buildMockAdCopy(request: GenerateAdRequest): AdPreviewData {
  const { product, targetAudience: audience } = request
  const callToAction = DEFAULT_CTA_BY_GOAL[request.adObjective]

  if (/urdu/i.test(request.tone)) {
    return {
      headlines: [`${product}: آج ہی آزمائیں`, 'محدود وقت کی پیشکش', 'معیار جس پر بھروسہ ہو'],
      primaryTexts: [
        `${product} — خاص طور پر ${audience} کے لیے۔ معیار پر کوئی سمجھوتہ نہیں۔`,
        `کیا آپ کچھ بہتر ڈھونڈ رہے ہیں؟ ${product} آپ کے لیے حاضر ہے۔ ابھی رابطہ کریں!`,
        `ہزاروں خوش گاہکوں کا انتخاب: ${product}۔ پورے پاکستان میں مفت ڈیلیوری۔`,
      ],
      descriptions: ['پاکستان بھر میں مفت ڈیلیوری', 'ہزاروں صارفین کا اعتماد'],
      callToAction,
    }
  }

  if (/arabic/i.test(request.tone)) {
    return {
      headlines: [`${product}: جرّبه اليوم`, 'عرض لفترة محدودة', 'جودة تستحق الثقة'],
      primaryTexts: [
        `${product} — مصمم خصيصاً لـ ${audience}. جودة لا تُضاهى.`,
        `تبحث عن الأفضل؟ ${product} بين يديك. تواصل معنا الآن!`,
        `اختيار آلاف العملاء السعداء: ${product}. توصيل مجاني.`,
      ],
      descriptions: ['توصيل مجاني', 'موثوق من آلاف العملاء'],
      callToAction,
    }
  }

  return {
    headlines: [`${product}. Elevate your day.`, 'Limited-time offer', 'Quality you can trust'],
    primaryTexts: [
      `Made for ${audience.toLowerCase()}: ${product}. Premium quality without compromise.`,
      `Looking for something better? ${product} is here. Order now before stock runs out!`,
      `Loved by thousands of happy customers. Upgrade today with free delivery across Pakistan.`,
    ],
    descriptions: ['Free Express Delivery in Pakistan', 'Rated 4.9/5 by 12,000+ customers'],
    callToAction,
  }
}
