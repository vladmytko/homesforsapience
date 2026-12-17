// ===================== Imports =====================
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import Navbar from "../components/ReusableComponents/Navbar";
import Footer from "../components/ReusableComponents/Footer";
import { assets_manager as assets } from "../assets/assets_manager";

// ===================== Episode data and platform links =====================
// Replace null destinations with the published episode URLs when available.
/*const episodes = [
  {
    titleIndex: 0,
    image: assets.episode_comming_soon,
    spotify: "https://open.spotify.com/episode/4gMAViR8gYRuySEEfi8OpA",
    youtube: "https://www.youtube.com/watch?si=iVUHNCs4b16OD2iahttps%3A%2F%2Fopen.spotify.com%2Fepisode%2F4gMAViR8gYRuySEEfi8OpA%3Fsi%3DYkN3nDFzQLCemP7L6EiMwQ&v=HLphKXABWdI&feature=youtu.be",
  },
  {
    titleIndex: 1,
    image: assets.episode_comming_soon,
  },
  { 
    titleIndex: 2, 
    image: assets.episode_comming_soon 
  },
  {
    titleIndex: 3,
    image: assets.episode_comming_soon,
  },
  { 
    titleIndex: 4, 
    image: assets.episode_comming_soon 
  },
].map((episode, index) => ({
  ...episode,
  number: String(index + 1).padStart(2, "0"),
  spotify: episode.spotify ?? null,
  youtube: episode.youtube ?? null,
}));*/

// ===================== Guest data =====================
const guests = [
  {
    titleIndex: 0,
    nameKey: "guestName3",
    roleKey: "propertyInvestor",
    image: assets.episode3_guest_image,
    episodeNum: 3,
    spotify:
      "https://open.spotify.com/episode/0CGux8d76481Q5jdvpW5lT?si=95e1dbf432e94932&nd=1&dlsi=1c75abd4361644f9",
    youtube: "https://www.youtube.com/watch?v=G721m301rvU",
  },
  {
    titleIndex: 1,
    nameKey: "guestName2",
    roleKey: "propertyInvestor",
    image: assets.eposode2_guest_image,
    episodeNum: 2,
    spotify: "https://open.spotify.com/episode/4ixyIhWv7Avtm9zLvNxaFs",
    youtube: "https://www.youtube.com/watch?v=wM-sjGHMeh8",
  },
  {
    titleIndex: 2,
    nameKey: "guestName1",
    roleKey: "propertyInvestor",
    image: assets.eposode1_guest_image,
    episodeNum: 1,
    spotify: "https://open.spotify.com/episode/4gMAViR8gYRuySEEfi8OpA",
    youtube:
      "https://www.youtube.com/watch?si=iVUHNCs4b16OD2iahttps%3A%2F%2Fopen.spotify.com%2Fepisode%2F4gMAViR8gYRuySEEfi8OpA%3Fsi%3DYkN3nDFzQLCemP7L6EiMwQ&v=HLphKXABWdI&feature=youtu.be",
  },
  
  {
    titleIndex: 3,
    nameKey: "comingSoon",
    roleKey: null,
    image: assets.episode_comming_soon,
  },
  {
    titleIndex: 4,
    nameKey: "comingSoon",
    roleKey: null,
    image: assets.episode_comming_soon,
  },
].map((guest, index) => ({
  ...guest,
  number: String(index + 1).padStart(2, "0"),
  spotify: guest.spotify ?? null,
  youtube: guest.youtube ?? null,
}));

// ===================== Reusable social media links =====================
function SocialLinksPodcast() {
  const { t } = useLanguage();
  const content = t.podcastPage;
  return (
    <div className="mt-4 flex items-center gap-6 text-3xl font-bold leading-none">
      <a
        href="https://www.youtube.com/@HomesforSapiensPodcast"
        target="_blank"
        rel="noreferrer"
        aria-label={content.youtubeLabel}
      >
        <img
          src={assets.youtube_brand_primary}
          alt=""
          className="size-14 object-contain"
        />
      </a>
      <a
        href="https://www.youtube.com/@HomesforSapiensPodcast"
        target="_blank"
        rel="noreferrer"
        aria-label={content.spotifyLabel}
      >
        <img
          src={assets.spotify_brand_full}
          alt=""
          className="size-14 object-contain"
        />
      </a>
    </div>
  );
}

function SocialPlatformLinks() {
  const { t } = useLanguage();
  const content = t.podcastPage;
  return (
    <div className="mt-4 flex items-center gap-6 text-3xl font-bold leading-none">
      <a
        href="https://www.linkedin.com/in/timur-khismatullin-uk/"
        target="_blank"
        rel="noreferrer"
        aria-label={content.linkedinLabel}
      >
        <img src={assets.linkedin} alt="" className="size-14 object-contain" />
      </a>
      <a
        href="https://www.facebook.com/timur.khismatullin.7"
        target="_blank"
        rel="noreferrer"
        aria-label={content.facebookLabel}
      >
        <img
          src={assets.facebook_link}
          alt=""
          className="size-14 object-contain"
        />
      </a>
      <a
        href="https://www.instagram.com/timur_uk_property/"
        target="_blank"
        rel="noreferrer"
        aria-label={content.instagramLabel}
      >
        <img
          src={assets.instagram_brand_full}
          alt=""
          className="size-14 object-contain"
        />
      </a>
    </div>
  );
}

// ===================== Podcast page =====================
export default function Podcast() {
  // ===================== Translations and notification state =====================
  const { t } = useLanguage();
  const content = t.podcastPage;
  const [notice, setNotice] = useState("");
  const [formNotice, setFormNotice] = useState(false);

  // ===================== Guest application email handler =====================
  // Opens the visitor’s email app with the completed application details.
  // NEED TO CHANGE FUNCTION BELOW
  function apply(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${content.emailName}: ${data.get("name")}\n${content.emailEmail}: ${data.get("email")}\n${content.emailRole}: ${data.get("role")}\n${content.emailCompany}: ${data.get("company")}\n\n${data.get("message")}`;
    window.location.href = `mailto:vladyslavmytko@gmail.com?subject=${encodeURIComponent(content.emailSubject)}&body=${encodeURIComponent(body)}`;
    setFormNotice(true);
  }

  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#31110f]">
      {/* ===================== Navigation section ===================== */}
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-6 leading-snug sm:px-6 lg:px-9 lg:py-8 [&_h2]:mb-3 [&_h2]:font-[Georgia] [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:tracking-tight lg:[&_h2]:text-[42px] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4">
        {/* ===================== Podcast introduction section ===================== */}
        <section
          className="grid items-center gap-6 pb-8 sm:grid-cols-2 lg:gap-11"
          aria-labelledby="podcast-title"
        >
          <div>
            <p className="text-sm tracking-[5px] uppercase">{content.label}</p>
            <h1
              className="mt-2 mb-5 font-[Georgia] text-5xl font-bold leading-none tracking-tight lg:text-[58px]"
              id="podcast-title"
            >
              {content.titleFirst}
              <br />
              {content.titleSecond}
            </h1>
            <p className="mb-6 max-w-lg text-lg sm:text-xl">{content.intro}</p>
            <div className="flex flex-wrap gap-3 lg:gap-5">
              <a
                className="group inline-flex min-h-12 min-w-40 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-transparent px-5 py-3 text-sm font-semibold text-[#31110f] transition-colors hover:bg-[#59251e] sm:px-6 sm:text-base hover:text-white"
                href="https://open.spotify.com/show/7xcg8S7hdvLTMh6q5oMhq6"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={assets.spotify_brand_full}
                  alt=""
                  className="size-8 shrink-0 group-hover:hidden"
                />
                <img
                  src={assets.spotify_brand_secondary}
                  alt=""
                  className="hidden size-8 shrink-0 group-hover:block"
                />
                Spotify
              </a>
              <a
                className="group inline-flex min-h-12 min-w-40 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-transparent px-5 py-3 text-sm font-semibold text-[#31110f] transition-colors hover:bg-[#59251e] sm:px-6 sm:text-base hover:text-white"
                href="https://www.youtube.com/@HomesforSapiensPodcast"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={assets.youtube_brand_primary}
                  alt=""
                  className="size-8 shrink-0 group-hover:hidden"
                />
                <img
                  src={assets.youtube_brand_secondary}
                  alt=""
                  className="hidden size-8 shrink-0 group-hover:block"
                />
                YouTube
              </a>
              <a
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-[#59251e] px-5 py-3 text-sm font-semibold text-white transition-colors  hover:bg-[#faf6f1] sm:px-6 sm:text-base hover:text-[#59251e]"
                href="#about-podcast"
              >
                {content.aboutTitle}
              </a>
            </div>
          </div>
          <img
            className="rounded-2xl object-cover min-h-20 sm:h-72 lg:h-90 w-full"
            src={assets.podcast_banner}
            alt={content.bannerAlt}
          />
        </section>

        {/* ===================== Podcast guests section ===================== */}
        <section
          className="scroll-mt-24 border-t border-[#ddcec4] pt-6 pb-8"
          id="guests"
          aria-labelledby="guests-title"
        >
          <div className="mb-6 flex items-center justify-between gap-3 [&>h2]:mb-0">
            <h2 id="guests-title">{content.guestsTitle}</h2>
          </div>
          <div
            className="grid w-full scroll-mt-24 grid-cols-[repeat(auto-fit,minmax(min(100%,200px),280px))] justify-center gap-x-6 gap-y-8 px-4 sm:gap-x-8 sm:px-6 lg:grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] lg:gap-5 lg:px-0"
            id="guest-list"
          >
            {guests.map((guest) => (
              <article
                className="overflow-hidden rounded-2xl border border-[#e6d9cf] bg-linear-to-br from-[#fcf9f4] to-[#f5eee6] shadow-sm"
                key={guest.number}
              >
                <div className="relative h-64 sm:h-46 bg-linear-to-br from-[#d4ccc4] to-[#e9e0d5]">
                  <img
                    src={guest.image}
                    alt={content[guest.nameKey]}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />

                  {Number(guest.number) >= 4 && Number(guest.number) <= 5 && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#31110f] px-3 py-1 text-[10px] font-semibold tracking-wide text-white">
                      {content.comingSoon}
                    </span>
                  )}
                  {Number(guest.episodeNum) == 3 && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#fed302] px-3 py-1 text-[10px] font-semibold tracking-wide text-black">
                      {content.newEpisode}
                    </span>
                  )}
                </div>
                <div className="p-3 sm:px-4 [&>h3]:mb-1 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:tracking-tight">
                  <h3>{content[guest.nameKey]}</h3>
                  <p className="mb-1 min-h-8 text-[10px] tracking-widest uppercase">
                    {guest.roleKey ? content[guest.roleKey] : ""}
                  </p>
                  <p className="mb-1 text-xs tracking-wider">
                    {content.episodeLabel} {guest.episodeNum}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ddcec4] pt-2.5">
                    {[
                      ["spotify", "Spotify", assets.spotify],
                      ["youtube", "YouTube", assets.youtube_logo],
                    ].map(([key, label, icon]) =>
                      guest[key] ? (
                        <a
                          key={key}
                          href={guest[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex cursor-pointer items-center gap-1 text-[12px] font-semibold ${key === "spotify" ? "text-[#00a32b]" : "text-[#31110f]"}`}
                        >
                          <img src={icon} alt="" className="size-7 shrink-0" />
                          {label}
                        </a>
                      ) : (
                        <button
                          key={key}
                          type="button"
                          className={`flex cursor-pointer items-center gap-1 text-[12px] font-semibold [&>span]:grid [&>span]:size-5 [&>span]:place-items-center [&>span]:rounded-full [&>span]:text-lg [&>span]:text-white ${key === "spotify" ? "text-[#00a32b]" : "text-[#31110f]ß"}`}
                          onClick={() => setNotice(label)}
                        >
                          <img src={icon} alt="" className="size-7 shrink-0›" />
                          {label}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm empty:hidden" role="status">
            {notice ? content.linksNotice.replace("{{platform}}", notice) : ""}
          </p>
        </section>

        {/* ===================== Latest episodes section ===================== */}
        {/**  
        <section
          className="scroll-mt-24 border-t border-[#ddcec4] pt-6 pb-8"
          id="episodes"
          aria-labelledby="episodes-title"
        >
          <div className="mb-6 flex items-center justify-between gap-3 [&>h2]:mb-0 [&>a]:text-xs [&>a]:whitespace-nowrap sm:[&>a]:text-sm [&>a>span]:ml-2 [&>a>span]:align-middle [&>a>span]:text-2xl">
            <h2 id="episodes-title">{content.episodesTitle}</h2>
          </div>
          <div
            className="grid w-full scroll-mt-24 grid-cols-[repeat(auto-fit,minmax(min(100%,200px),280px))] justify-center gap-x-6 gap-y-8 px-4 sm:gap-x-8 sm:px-6 lg:grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] lg:gap-5 lg:px-0" 
            id="episode-list"
          >
            {episodes.map((episode) => (
              <article
                className="overflow-hidden rounded-2xl border border-[#e6d9cf] bg-linear-to-br from-[#fcf9f4] to-[#f5eee6] shadow-sm "
                key={episode.number}
              >
                <div className="relative h-64 sm:h-46 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>button]:absolute [&>button]:right-2.5 [&>button]:bottom-2.5 [&>button]:grid [&>button]:size-8 [&>button]:cursor-pointer [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-[#fffaf4]">
                  <img src={episode.image} alt="" loading="lazy" />
                  {Number(episode.number) >= 2 && Number(episode.number) <= 5 && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#31110f] px-3 py-1 text-[10px] font-semibold tracking-wide text-white">
                      {content.comingSoon}
                    </span>
                  )}
                </div>

                <div className="p-3 [&>h3]:mb-1 [&>h3]:min-h-14 [&>h3]:text-base [&>h3]:font-semibold [&>h3]:leading-snug [&>h3]:text-[#15110f]">
                  <p className="mb-1 text-xs tracking-wider">
                    {content.episodeLabel} {episode.number}
                  </p>
                  <h3>{content.episodeTitles[episode.titleIndex]}</h3>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ddcec4] pt-2.5">
                    {[
                      ["spotify", "Spotify", assets.spotify],
                      ["youtube", "YouTube", assets.youtube_logo],
                    ].map(([key, label, icon]) =>
                      episode[key] ? (
                        <a
                          key={key}
                          href={episode[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex cursor-pointer items-center gap-1 text-[12px] font-semibold ${key === "spotify" ? "text-[#00a32b]" : "text-[#31110f]"}`}
                        >
                          <img src={icon} alt="" className="size-9 shrink-0" />
                          {label}
                        </a>
                      ) : (
                        <button
                          key={key}
                          type="button"
                          className={`flex cursor-pointer items-center gap-1 text-[12px] font-semibold [&>span]:grid [&>span]:size-5 [&>span]:place-items-center [&>span]:rounded-full [&>span]:text-lg [&>span]:text-white ${key === "spotify" ? "text-[#00a32b]" : "text-[#31110f]ß"}`}
                          onClick={() =>
                            setNotice(
                              label,
                            )
                          }
                        >
                          <img src={icon} alt="" className="size-10 shrink-0›" />
                          {label}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm empty:hidden" role="status">
            {notice ? content.linksNotice.replace("{{platform}}", notice) : ""}
          </p>
        </section>
        */}

        {/* ===================== Host and podcast information section ===================== */}
        <section className="scroll-mt-24 border-t border-[#ddcec4] pt-6 pb-8 grid gap-9 lg:grid-cols-[1.50fr_1fr] lg:min-h-140">
          {/* ===================== Meet the host ===================== */}
          <div>
            <h2>{content.hostTitle}</h2>
            <div className="grid gap-5 sm:grid-cols-[220px_1fr] lg:grid-cols-[50%_1fr] lg:gap-7 [&>img]:w-fit [&>img]:h-fit [&>img]:min-h-90 [&>img]:max-h-110 [&>img]:rounded-2xl [&>img]:object-cover [&>div>h3]:mt-1 [&>div>h3]:mb-2 [&>div>h3]:font-[Georgia] [&>div>h3]:text-3xl [&>div>h3]:font-bold [&>div>h3]:tracking-tight [&>div>p]:mb-6 [&>div>p]: text-lg">
              <img
                src={assets.home_founder}
                alt={content.hostAlt}
                loading="lazy"
              />
              <div>
                <h3>{content.hostName}</h3>
                <p className="mb-5 text-xs tracking-[3px] uppercase">
                  {content.hostRole}
                </p>
                <p>{content.hostIntro}</p>
                <p>{content.hostDescription}</p>
                <SocialLinksPodcast />
              </div>
            </div>
          </div>
          {/* ===================== About the podcast ===================== */}
          <div
            className="scroll-mt-24 border-t border-[#ddcec4] pt-6 lg:mt-16 lg:border-t-0 lg:border-l lg:border-[#bca095] lg:pt-0 lg:pl-11 [&>p]:mb-6 [&>ul]:grid [&>ul]:gap-3 [&_li]:flex [&_li]:items-center [&_li]:gap-2 [&_li]:text-lg [&_li>span]:rounded-md [&_li>span]:text-xl [&_li>span]:text-black [&>h3]:mt-1 [&>h3]:mb-2 [&>h3]:font-[Georgia] [&>h3]:text-3xl [&>h3]:font-bold [&>h3]:tracking-tight"
            id="about-podcast"
          >
            <h3>{content.aboutTitle}</h3>
            <p className="mb-5 text-xs tracking-[3px] uppercase">
              {content.aboutTagline}
            </p>
            <p className="text-lg">{content.aboutDescription}</p>
            <ul>
              {content.aboutPoints.map((item) => (
                <li key={item}>
                  <span>◦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================== Guest applications and contact section ===================== */}
        <section className="scroll-mt-24 border-t border-[#ddcec4] pt-6 pb-8 grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:gap-14 [&>div>p]:mb-5 [&>div>p]:text-lg">
          {/* ===================== Become a guest application form ===================== */}
          <div>
            <h2>{content.guestTitle}</h2>
            <p>{content.guestIntro}</p>
            <form
              className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 [&_input]:min-w-0 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-[#baa99f] [&_input]:bg-transparent [&_input]:px-4 [&_input]:py-3.5 [&_input]:text-base [&_select]:min-w-0 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-[#baa99f] [&_select]:bg-transparent [&_select]:px-4 [&_select]:py-2.5 [&_select]:text-base [&_textarea]:col-span-full [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-[#baa99f] [&_textarea]:bg-transparent [&_textarea]:px-4 [&_textarea]:py-2.5 [&_textarea]:text-base [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-[#a6754f] [&_select:focus-visible]:outline-2 [&_textarea:focus-visible]:outline-2"
              onSubmit={apply}
            >
              <input
                name="name"
                aria-label={content.nameLabel}
                placeholder={content.namePlaceholder}
                autoComplete="name"
                required
                maxLength={100}
              />
              <input
                name="email"
                type="email"
                aria-label={content.emailLabel}
                placeholder={content.emailPlaceholder}
                autoComplete="email"
                required
              />
              <select
                name="role"
                aria-label={content.roleLabel}
                defaultValue=""
                required
              >
                <option value="" disabled>
                  {content.rolePlaceholder}
                </option>
                {content.roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
              <input
                name="company"
                aria-label={content.companyLabel}
                placeholder={content.companyPlaceholder}
                autoComplete="organization"
                maxLength={150}
              />
              <textarea
                name="message"
                aria-label={content.messageLabel}
                placeholder={content.messagePlaceholder}
                required
                maxLength={3000}
                rows={3}
              />
              <button
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-[#39120f] px-5 py-3 text-sm font-semibold text-[#fffaf4] transition-colors hover:bg-[#59251e] sm:px-6 sm:text-base justify-self-start"
                type="submit"
              >
                {content.submit}
              </button>
              <p className="col-span-full text-sm empty:hidden" role="status">
                {formNotice ? content.emailNotice : ""}
              </p>
            </form>
          </div>
          {/* ===================== Contact details and social links ===================== */}
          <div className="border-t border-[#ddcec4] pt-6 lg:border-t-0 lg:border-l lg:border-[#bca095] lg:pt-0 lg:pl-14 [&>p]:text-lg [&_address]:my-6 [&_address]:grid [&_address]:gap-4 [&_address]:not-italic [&_address>a]:flex [&_address>a]:items-center [&_address>a]:gap-3 [&_address>a]:text-lg [&_address>a]:wrap-anywhere [&_address_span]:min-w-6 [&_address_span]:text-2xl">
            <h2>{content.contactTitle}</h2>
            <p>{content.contactIntro}</p>
            <address>
              <a href="mailto:podcast@homesforsapiens.com">
                podcast@homesforsapiens.com
              </a>
              <a href="tel:+442071234567">+44 20 7123 4567</a>
            </address>
            <SocialPlatformLinks />
          </div>
        </section>
      </main>
      {/* ===================== Footer section ===================== */}
      <Footer />
    </div>
  );
}
