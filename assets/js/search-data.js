// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "Research areas and works in progress",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-curriculum-vitae",
          title: "Curriculum Vitae",
          description: "For a PDF version, click the &quot;PDF&quot; button to the right. However, the web version will be the most up to date.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses taught and teaching experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-the-bookshelf",
          title: "The Bookshelf",
          description: "Books, ideas, and reading recommendations.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/bookshelf/";
          },
        },{id: "news-i-presented-a-paper-on-francisco-suarez-at-the-university-of-michigan-rackham-early-modern-philosophy-workshop",
          title: 'I presented a paper on Francisco Suarez at the University of Michigan Rackham...',
          description: "",
          section: "News",},{id: "news-i-presented-a-paper-on-francisco-suarez-at-the-institute-for-macintyrean-enquiry-s-annual-conference-hosted-by-the-university-of-pennsylvania-the-theme-was-intellectual-traditions-in-conflict",
          title: 'I presented a paper on Francisco Suarez at the Institute for MacIntyrean Enquiry’s...',
          description: "",
          section: "News",},{id: "news-i-commented-on-a-paper-by-godehard-brüntrup-at-the-philosophical-legacy-of-robert-merrihew-adams-at-princeton-theological-seminary",
          title: 'I commented on a paper by Godehard Brüntrup at “The Philosophical Legacy of...',
          description: "",
          section: "News",},{id: "news-i-attended-the-spring-2026-thomistic-circles-conference-what-is-a-form-and-how-do-we-understand-it-in-washington-d-c",
          title: 'I attended the Spring 2026 Thomistic Circles Conference: “What is a Form and...',
          description: "",
          section: "News",},{id: "news-i-presented-at-the-philosophy-of-francisco-suarez-at-the-university-of-gröningen-in-the-netherlands",
          title: 'I presented at “The Philosophy of Francisco Suarez” at the University of Gröningen...',
          description: "",
          section: "News",},{id: "news-i-will-be-based-in-brooklyn-ny-this-summer-from-mid-may-until-the-end-of-august-if-you-are-in-the-nyc-area-and-would-like-to-connect-please-feel-free-to-reach-out",
          title: 'I will be based in Brooklyn, NY this summer, from mid-May until the...',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-prospectus-and-advanced-to-candidacy",
          title: 'I successfully defended my prospectus and advanced to candidacy.',
          description: "",
          section: "News",},{id: "news-i-presented-a-paper-on-kant-s-political-philosophy-at-nustep-2026",
          title: 'I presented a paper on Kant’s political philosophy at NUSTEP 2026.',
          description: "",
          section: "News",},{id: "news-upcoming-i-was-accepted-into-the-twentieth-annual-conference-of-the-leibniz-society-of-north-america-held-at-uc-riverside-in-october-2026-i-will-be-presenting-on-leibniz-s-principle-of-individuation-and-his-conception-of-the-intellect",
          title: '(Upcoming) I was accepted into the Twentieth Annual Conference of the Leibniz Society...',
          description: "",
          section: "News",},{id: "news-i-presented-my-draft-paper-kant-s-theory-of-moral-intelligibility-at-the-twenty-third-annual-atlantic-canada-seminar-in-early-modern-philosophy",
          title: 'I presented my (draft) paper, “Kant’s Theory of Moral Intelligibility,” at the Twenty-Third...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-at-universidad-de-los-andes-in-chile-on-current-trends-in-philosophical-research-in-the-united-states",
          title: 'I gave a talk at Universidad de los Andes in Chile on current...',
          description: "",
          section: "News",},{id: "news-upcoming-i-was-accepted-to-present-in-the-colloquium-from-leibniz-to-kant-ruptures-and-continuities-at-the-university-of-são-paulo-i-will-present-remotely-a-paper-titled-kant-on-re-defining-metaphysics-about-kant-s-conception-of-the-method-of-metaphysics-and-its-proper-subject-matter",
          title: '(Upcoming) I was accepted to present in the Colloquium ‘From Leibniz to Kant:...',
          description: "",
          section: "News",},{id: "news-i-returned-to-pittsburgh-for-the-fall-semester-this-term-i-will-be-giving-some-presentations-and-working-on-my-dissertation",
          title: 'I returned to Pittsburgh for the Fall semester. This term I will be...',
          description: "",
          section: "News",},{id: "news-i-started-leading-a-reading-group-on-hegel-s-elements-of-the-philosophy-of-right-1821-for-undegraduate-students-here-at-pitt",
          title: 'I started leading a reading group on Hegel’s Elements of the Philosophy of...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-on-hegel-s-lectures-on-the-philosophy-of-religion-for-the-breakfast-philosophy-club-a-student-led-initiative-bringing-together-undergraduate-and-graduate-students-from-the-university-of-pittsburgh-carnegie-mellon-university-and-duquesne-university",
          title: 'I gave a talk on Hegel’s Lectures on the Philosophy of Religion for...',
          description: "",
          section: "News",},{id: "news-i-presented-my-paper-from-complete-unity-to-complete-concepts-a-suárezian-motive-in-leibniz-s-epistemology-at-the-twentieth-annual-conference-of-the-leibniz-society-of-north-america-at-the-university-of-california-riverside",
          title: 'I presented my paper “From Complete Unity to Complete Concepts: A Suárezian Motive...',
          description: "",
          section: "News",},{id: "news-i-presented-my-paper-kant-on-moral-conscience-at-the-series-issuing-citations-organized-by-the-beatrice-institute-pittsburgh",
          title: 'I presented my paper “Kant on Moral Conscience” at the series Issuing Citations...',
          description: "",
          section: "News",},{id: "news-i-was-invited-by-the-philosophy-club-at-the-university-of-pittsburgh-a-student-run-organization-dedicated-to-fostering-philosophical-discussion-to-speak-about-hegel-s-philosophy-of-art-and-its-place-within-his-philosophical-system",
          title: 'I was invited by the Philosophy Club at the University of Pittsburgh, a...',
          description: "",
          section: "News",},{id: "news-i-presented-my-paper-kant-on-re-defining-metaphysics-at-the-colloquium-from-leibniz-to-kant-ruptures-and-continuities-at-the-university-of-são-paulo",
          title: 'I presented my paper “Kant on Re-Defining Metaphysics” at the Colloquium ‘From Leibniz...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-on-the-reception-of-german-idealism-in-the-twenty-first-century-at-the-breakfast-philosophy-club-a-student-led-initiative-that-brings-together-undergraduate-and-graduate-students-from-the-university-of-pittsburgh-carnegie-mellon-university-and-duquesne-university",
          title: 'I gave a talk on the reception of German Idealism in the twenty-first...',
          description: "",
          section: "News",},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
