"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Target, Compass, Landmark, ArrowRight, UserCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function AboutClient() {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-[#0B2241] text-white py-12 sm:py-16 border-b-4 border-[#FF6B00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white p-2 shrink-0 shadow-xl">
            <Image
              src="/images/party-logo.png"
              alt="Official Red Rose Emblem"
              fill
              className="object-contain p-2"
            />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
              {t("About the Party", "दल का परिचय")}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold">
              राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
              {t(
                "Rashtriya Parivartan Party (Akhand Bharat) — Short Name: रापपा (अखंड भारत). Founded by Shri Anendra Kumar Singh.",
                "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) — संक्षिप्त नाम: रापपा (अखंड भारत)। संस्थापक: श्री अनेंद्र कुमार सिंह।"
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Foundation & Founder */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="relative h-80 rounded-xl overflow-hidden bg-amber-50">
              <Image
                src="/images/president-portrait.jpg"
                alt="Shri Anendra Kumar Singh"
                fill
                className="object-cover object-top"
              />
            </div>
            <div>
              <span className="text-xs font-bold text-[#C8102E] uppercase">
                {t("Founder & National President", "संस्थापक एवं राष्ट्रीय अध्यक्ष")}
              </span>
              <h2 className="text-xl font-extrabold text-[#0B2241] mt-1">
                {t("Shri Anendra Kumar Singh", "श्री अनेंद्र कुमार सिंह")}
              </h2>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {t(
                  "Detailed historical narrative and founder biography will be published upon receipt of the official party document.",
                  "विस्तृत ऐतिहासिक विवरण एवं संस्थापक जीवन परिचय दल के आधिकारिक दस्तावेज़ प्राप्त होने पर प्रकाशित किया जाएगा।"
                )}
              </p>
              <Link
                href="/leadership"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2241] hover:text-[#C8102E] mt-3"
              >
                <span>{t("View Leadership Profile", "नेतृत्व प्रोफ़ाइल देखें")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-[#0B2241]">
                <Landmark className="w-5 h-5 text-[#FF6B00]" />
                <h2 className="text-xl font-extrabold">
                  {t("Foundation & Headquarters", "स्थापना एवं मुख्यालय")}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    {t("National Headquarters", "राष्ट्रीय मुख्यालय")}
                  </div>
                  <div className="font-bold text-[#0B2241] mt-1">
                    {t("Lucknow, Uttar Pradesh, India", "लखनऊ, उत्तर प्रदेश, भारत")}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    {t("Central Office", "केंद्रीय कार्यालय")}
                  </div>
                  <div className="font-bold text-[#0B2241] mt-1">
                    {t("Noida, Gautam Buddha Nagar, UP", "नोएडा, गौतम बुद्ध नगर, उत्तर प्रदेश")}
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pt-2">
                {t(
                  "Party History: Complete chronological history and foundation milestones are awaiting official party release and can be updated anytime from the Admin CMS Dashboard.",
                  "दल का इतिहास: पूर्ण कालानुक्रमिक इतिहास और स्थापना के प्रमुख पड़ाव दल द्वारा आधिकारिक रूप से जारी किए जाने की प्रतीक्षा में हैं और एडमिन सीएमएस डैशबोर्ड से अद्यतन किए जा सकते हैं।"
                )}
              </p>
            </div>

            {/* Philosophy, Vision, Mission */}
            <div id="vision" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded-2xl p-6 bg-orange-50/40 space-y-2">
                <Compass className="w-6 h-6 text-[#FF6B00]" />
                <h3 className="text-lg font-extrabold text-[#0B2241]">
                  {t("Party Philosophy", "दल का दर्शन")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {t(
                    "Guided by four core pillars: Rashtra Hit (National Interest), Jan Hit (Public Welfare), Samajik Nyay (Social Justice), and Samriddh Bharat (Prosperous India).",
                    "चार मूल स्तंभों से प्रेरित: राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत।"
                  )}
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-6 bg-green-50/40 space-y-2">
                <Target className="w-6 h-6 text-[#138808]" />
                <h3 className="text-lg font-extrabold text-[#0B2241]">
                  {t("Vision & Mission", "दृष्टिकोण एवं मिशन")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {t(
                    "To build an accountable, transparent, and inclusive democratic India where every citizen enjoys justice, dignity, security, and economic opportunity.",
                    "एक ऐसे उत्तरदायी, पारदर्शी और समावेशी लोकतांत्रिक भारत का निर्माण जहाँ प्रत्येक नागरिक को न्याय, सम्मान, सुरक्षा और आर्थिक अवसर प्राप्त हों।"
                  )}
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C8102E]" />
                <h3 className="text-lg font-extrabold text-[#0B2241]">
                  {t("Constitutional Commitments", "संवैधानिक प्रतिबद्धताएँ")}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {t(
                  "Rashtriya Parivartan Party (Akhand Bharat) bears true faith and allegiance to the Constitution of India as by law established, and to the principles of socialism, secularism, and democracy, and upholds the sovereignty, unity, and integrity of India.",
                  "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) विधि द्वारा स्थापित भारत के संविधान तथा समाजवाद, पंथनिरपेक्षता और लोकतंत्र के सिद्धांतों के प्रति सच्ची श्रद्धा एवं निष्ठा रखती है तथा भारत की संप्रभुता, एकता और अखंडता को बनाए रखने के लिए प्रतिबद्ध है।"
                )}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/constitution"
                  className="inline-flex items-center gap-1.5 bg-[#0B2241] text-white text-xs font-bold px-4 py-2 rounded-md"
                >
                  <span>{t("Read Party Constitution", "दल का संविधान पढ़ें")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/join"
                  className="inline-flex items-center gap-1.5 bg-[#FF6B00] text-white text-xs font-bold px-4 py-2 rounded-md"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{t("Join the Party", "पार्टी से जुड़ें")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

