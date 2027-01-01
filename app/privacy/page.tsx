import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Guitar Atlas privacy policy: what we collect, how we use it, third-party services, AI features, and account deletion.",
};

export default function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-24">
      <header className="border-b border-brand-cream/15 pb-8">
        <p className="font-body text-xs uppercase tracking-[0.2em] text-brand-cream/60">
          Guitar Atlas · Last updated January 1, 2027
        </p>
        <h1 className="mt-3 text-5xl font-semibold leading-tight text-brand-cream">
          Privacy Policy
        </h1>
      </header>

      <div className="prose-content space-y-12 text-brand-cream/85">
        <Section title="Overview">
          <p>
            Guitar Atlas helps users learn guitar and pedal steel, organize
            repertoire, track practice, save curriculum items, and use
            AI-assisted music theory support.
          </p>
        </Section>

        <Section title="Information We Collect">
          <p>Guitar Atlas may collect the following information when you use the app or this website:</p>
          <ul>
            <li>Account information, such as email address and profile details you choose to provide.</li>
            <li>
              User-created learning content, such as pieces, notes, saved
              scales, saved chords, saved curriculum content, practice sessions,
              playlists, course progress, and studio-related learning data.
              This includes the lessons you finish and the module tests you
              pass, with the day and your score, so that they are the same on
              every device you sign in on. It also includes what you enter in
              the Practice Coach: your gigs (name, date, place, rehearsal dates,
              songs and your notes about them), growth goals, songs you keep
              ready, practice settings, and your daily plan and practice log.
              It is saved in your account so that it is the same on every device
              you sign in on.
            </li>
            <li>
              If you join a studio, your teacher can see your songs, saved
              items, practice and the lessons you finish, for as long as you are
              in the studio.
            </li>
            <li>Chat content you send to Atlas Chat and contextual learning data needed to answer your music-related questions.</li>
            <li>
              Media or file uploads you choose to add to your account. Audio
              stems you upload or have made from a song (for example an isolated
              guitar track and a backing track) are stored privately. Only you
              can use them and, if you join a studio, your teacher. You can
              remove them where you play them. If you delete a piece, the stems
              for its video are kept in case you add the video again. They are
              deleted when you delete your account.
            </li>
            <li>
              A plan record for your account (the plan, its status, and its
              start and end dates), which tells the app which features are
              available. Every feature is free today, so this record doesn&apos;t
              limit what you can use. If paid features are offered in the future
              and you buy one, this record would also show that purchase;
              payment details such as card numbers would be handled entirely by
              the payment processors listed below and would never reach our
              servers.
            </li>
            <li>App diagnostics and crash data when crash reporting is enabled.</li>
            <li>Usage statistics: which features of the app are used (see Usage Statistics).</li>
            <li>
              If you join the waiting list on this website: the email address
              you enter, when you entered it, and which page or link you
              joined from. We keep it so we can email you about Guitar Atlas,
              such as when your invite is ready, and use it for nothing else.
              The list is separate from any app account. To be taken off it,
              email{" "}
              <a
                href="mailto:privacy@guitaratlas.app"
                className="text-brand-primary hover:underline"
              >
                privacy@guitaratlas.app
              </a>
              .
            </li>
          </ul>
          <p>
            The tuner uses your microphone to hear the string you are tuning.
            That audio is analyzed on your device and is never recorded or
            uploaded. A lesson can also listen to the notes you play, only while
            you have turned listening on; that audio is analyzed on your device
            in the same way and is never recorded or uploaded.
          </p>
          <p>
            The Practice Coach records your playing only when you press Record.
            The sound stays on your device and the app never uploads it. Details
            about a recording, such as its date, length and title, are saved in
            your account. If you tell the Practice Coach how you feel that day,
            that stays on your device and is not saved in your account.
          </p>
        </Section>

        <Section title="Usage Statistics">
          <p>
            The web app and the iPhone, iPad and Mac apps may record which
            features are used, so that we can see what helps people and improve
            it. These are actions such as opening the app or one of its pages,
            opening or finishing a lesson, adding a piece, starting or finishing
            practice, starting a session with the Practice Coach, and using the
            metronome, the tuner, a loop or the speed trainer. In the pedal
            steel screens they are actions such as looking up a chord, creating,
            opening or saving a tab, starting playback, and importing or
            exporting.
          </p>
          <p>
            Each one is recorded with the time, the platform (web, iPhone or
            iPad, or Mac), the app version and, where it applies, which page,
            tool, course or way of adding a piece it was. We never record what
            you type or name: no titles, searches, notes, chat messages or file
            names, and not which piece it was.
          </p>
          <p>
            When you are signed in, these statistics are linked to your account.
            When you are not, a visit gets a random number that is gone when you
            close the app. Nothing is stored on your device for this, except
            your choice if you switch them off.
          </p>
          <p>
            Usage statistics are kept for up to 25 months and deleted with your
            account. They are stored with Supabase (see Third-Party Services),
            are not shared with anyone else or sold, and are not used for
            advertising.
          </p>
          <p>
            You can switch them off at any time in your Profile with{" "}
            <strong>Share usage statistics</strong>, on each device you use.
            From then on nothing more is recorded there. What was recorded
            before is kept as described above.
          </p>
        </Section>

        <Section title="How We Use Information">
          <p>We use this information to:</p>
          <ul>
            <li>
              Provide account access and sync your saved learning data, including
              your practice plan and log, between your devices.
            </li>
            <li>Show your pieces, library items, curriculum progress, practice history, and studio content.</li>
            <li>Generate AI-assisted music theory and practice responses in Atlas Chat.</li>
            <li>Split a song or find its bars when you ask for it.</li>
            <li>Improve app reliability, diagnose crashes, and fix bugs.</li>
            <li>See which features are used, so that we know what to improve.</li>
            <li>Maintain app security and prevent abuse.</li>
          </ul>
        </Section>

        <Section title="AI Features">
          <p>
            Guitar Atlas uses Claude, an AI model provided by Anthropic, PBC,
            for three features:
          </p>
          <ul>
            <li>
              <strong>Atlas Chat.</strong>{" "}Before your first message, the app
              asks for your permission to share data with Anthropic. If you
              agree, each message you send, together with the conversation so
              far, short summaries of your earlier chats and a limited summary of
              your learning context, is sent to Anthropic to generate a response.
              That context can include your most recently opened pieces (title,
              artist, key, tempo, genre, tuning, capo, time signature and
              learning status), and, when relevant to your question, a
              piece&rsquo;s chord and scale pattern names, video and sheet music
              titles, what a saved item says and short excerpts of your piece
              notes; your saved Dojo library item titles, courses and review
              schedule; a practice summary (recent session dates, minutes, focus
              areas and what you practiced); and your local date and time zone.
              If you use the Practice Coach, it can also include your coming gigs
              (the name you gave them, the date, the instrument, song titles and
              how the songs stand), today&rsquo;s practice list, what you played
              today and your growth goal. We don&rsquo;t send your name, email
              address or uploaded files, or the Practice Coach&rsquo;s venues,
              rehearsals, notes on a gig or its songs, how you feel, or your
              recordings. You can decline, in which case Atlas Chat is not used
              and nothing is sent. If you agreed before Atlas Chat could know
              about your gigs and practice plan, the app asks you again before it
              sends them. You can say no and keep using Atlas Chat without them.
            </li>
            <li>
              <strong>Piece synopses.</strong>{" "}When the app generates the
              &ldquo;About&rdquo; content for a piece, the piece&rsquo;s title,
              artist and related public music metadata are sent to Anthropic.
            </li>
            <li>
              <strong>Tab import.</strong>{" "}When you import a PDF or image
              of a printed pedal steel tab into the tab editor, the file is
              uploaded to your account and images of its pages and measures,
              along with any notes you add about the document, are sent to
              Anthropic to transcribe them into editable tab. Nothing is sent
              unless you start an import.
            </li>
          </ul>
          <p>
            Requests are sent from our servers to Anthropic&rsquo;s API.
            Anthropic processes this data to provide the responses, and under
            Anthropic&rsquo;s commercial terms it does not use API inputs or
            outputs to train its models. Anthropic may retain data for a limited
            period for trust and safety purposes in line with its own policies (
            <a
              href="https://www.anthropic.com/legal/privacy"
              className="text-brand-primary hover:underline"
            >
              anthropic.com/legal/privacy
            </a>
            ). Atlas Chat conversations, and short summaries of them that Claude
            writes, are also stored in your Guitar Atlas account so that you can
            revisit them and Atlas Chat can remember what you worked on. They are
            deleted with your account.
          </p>
          <p>
            Do not include sensitive personal information in chat messages. AI
            responses may be inaccurate and should be treated as learning
            assistance, not professional advice.
          </p>
        </Section>

        <Section title="Splitting Songs and Finding Bars">
          <p>
            <strong>Splitting a song.</strong>{" "}If the app offers to split a
            song and you choose to, the audio file you pick is uploaded to your
            private storage, and our server sends it to MVSEP (mvsep.com), a
            separate company, which takes the part you choose, such as the guitar
            or the bass, out of it. The app asks for your agreement before the
            first split and asks you to confirm each one. The file is sent just as it is, so information
            stored inside it goes with it. A song bought from iTunes, for
            example, can hold your name and email address. We add nothing that
            names you or your account. We delete our copy of the file when the
            split is finished or has failed. The new tracks become your stems; if
            the app doesn&rsquo;t collect them, we delete them after about 30
            days. Once we have the tracks, we ask MVSEP to delete the split.
            MVSEP handles the file under its own terms and privacy policy, which
            say that uploaded files and results are deleted within a few days and
            are not used to train models. We don&rsquo;t control that. MVSEP
            works from outside the European Economic Area and the United Kingdom.
            We keep a short record of each split in your account, such as when it
            was made and a fingerprint of the file, to count your splits.
          </p>
          <p>
            <strong>Finding the bars.</strong>{" "}If the app offers to find the
            bars of a song and you choose to, a copy of the recording (your
            uploaded video, a piece&rsquo;s own recording, the backing track of
            your stems, or a file you pick) is put in your private storage, where
            our own server listens to it. The server sends back the beats and
            notes it hears. It doesn&rsquo;t keep the recording or pass it on.
            The copy is deleted right after. If something gets in the way, for
            example the app is closed too early, the app deletes it later, when
            you open one of your pieces again, and otherwise it goes when you
            delete your account.
          </p>
          <p>The sound of a YouTube video is never used for either.</p>
        </Section>

        <Section title="Third-Party Services">
          <p>Guitar Atlas uses third-party services to operate app features. These may include:</p>
          <ul>
            <li>
              Supabase for authentication, database (including this
              website&rsquo;s waiting list and the usage statistics), storage,
              and Edge Functions.
            </li>
            <li>
              Vercel for hosting this website, the web app, and the server that
              splits songs and finds bars.
            </li>
            <li>
              MVSEP (mvsep.com) for taking a part, such as the guitar or the bass,
              out of an audio file, only when you ask for it (see Splitting Songs
              and Finding Bars).
            </li>
            <li>
              Apple and Google, if you sign in with Apple or Google: they confirm
              who you are and share your email address and, if you allow it, your
              name (Apple can give a private relay address from Hide My Email
              instead of your real address, and Google also shares a link to your
              profile picture).
            </li>
            <li>Sentry for crash reporting and diagnostics.</li>
            <li>Anthropic (Claude) for Atlas Chat responses, piece synopses, and tab import (see AI Features).</li>
            <li>Music metadata, video, and media API providers for song discovery and enrichment features.</li>
            <li>
              RevenueCat for purchase management. Nothing is sold today, but the
              iOS and macOS apps connect to RevenueCat and, when you sign in,
              share your account id with it (a random identifier, not your email
              address), so that a purchase could be recognized across devices and
              apps if paid features are offered later. If they are, RevenueCat
              would also receive purchase events (product, price, renewal state).
              The web app does not use RevenueCat.
            </li>
            <li>
              Apple App Store, if purchases are offered in the future, for
              purchases made in the iOS and macOS apps.
            </li>
            <li>
              Stripe, if purchases are offered on the web in the future (card
              details would go directly to Stripe and would never be visible to
              us).
            </li>
          </ul>
          <p>Third-party services process data according to their own terms and privacy policies.</p>
        </Section>

        <Section title="Account Deletion">
          <p>
            You can request account deletion from inside the app. Deleting your
            account removes your account and associated saved Guitar Atlas data
            from the production backend, including your Practice Coach data, your
            stems and other files you uploaded in Guitar Atlas or Pedal Steel
            Atlas (which share one account), subject to legally required
            retention, backups, and operational logs. A file that was already
            sent to MVSEP for a split is handled under MVSEP&rsquo;s own terms.
            Files
            that another user&rsquo;s shared copy still uses, such as a piece a
            teacher shared with a student, are kept for that user.
          </p>
        </Section>

        <Section title="Data Security">
          <p>
            We use reasonable technical measures to protect user data, including
            authenticated access and backend authorization rules. No system can
            be guaranteed completely secure.
          </p>
        </Section>

        <Section title="Children">
          <p>
            Guitar Atlas is not intended for children under 13. Do not use the
            app if you are under 13.
          </p>
        </Section>
      </div>

      <div className="mt-16 rounded-lg border-l-2 border-brand-primary bg-brand-primary/5 p-6">
        <p className="font-semibold text-brand-cream">Contact</p>
        <p className="mt-2 text-brand-cream/85">
          For privacy questions or account support, email{" "}
          <a
            href="mailto:privacy@guitaratlas.app"
            className="text-brand-primary hover:underline"
          >
            privacy@guitaratlas.app
          </a>
          .
        </p>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <span
        aria-hidden
        className="mb-4 block h-[3px] w-8 rounded bg-brand-primary"
      />
      <h2 className="font-display text-2xl font-bold text-brand-cream">{title}</h2>
      <div className="mt-4 space-y-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul_li]:mb-2 leading-relaxed">
        {children}
      </div>
    </section>
  );
}
