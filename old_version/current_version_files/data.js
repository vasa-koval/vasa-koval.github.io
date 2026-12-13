window.BEVAL_SITE = {
  name: "Beval Games",
  tagline: "Our main task is to create really high-quality games.",
  accent: "#b9e7c8",
  accentStrong: "#73bd8c",
  logo: "assets/images/logo.png"
};
//
// Privacy Policies
//
const DEFAULT_PRIVACY_POLICY = {
  updated: "December 6, 2026",

  intro: `
    This Privacy Policy explains how <span class="accent">Beval Games</span> ("Developer")
    collects, uses, and discloses information when you use the
    <span class="accent">Two-Color Maze</span> app ("App").
    <br><br>
    The App is provided free of charge and is intended for use as is.
  `,

  sections: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        `
          <span class="accent">Beval Games</span> developed
          <span class="accent">Two-Color Maze</span> as an ad-supported application.
          The App uses advertising and in-app purchases to generate revenue.
          <br><br>
          The App uses third-party services and libraries, including advertising
          services, which may collect and share certain information with third parties
          as described in this Privacy Policy.
        `,
        `
          The following third-party services are used by the App. Their respective
          privacy policies provide additional information about how they process data:
          <br><br>
          Google Play Services —
          <a href="https://google.com/policies/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
          <br><br>
          Firebase —
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Privacy and Security</a>
          <br><br>
          AdMob —
          <a href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer">Privacy Information</a>
        `
      ]
    },
    {
      id: "information-we-collect",
      title: "Information We Collect and How It Is Used",
      paragraphs: [
        `
          <strong>AdMob</strong>
          <br><br>
          AdMob is Google's mobile advertising platform designed specifically for app
          developers. It may collect and process information to provide, personalize,
          measure, and improve advertisements displayed in the App.
          <br><br>
          To learn more about Google's use of data, you can review its
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Partner Sites Policy</a>.
        `,
        `
          <strong>Information that may be collected:</strong>
          <br><br>
          • Online identifiers, including cookie identifiers
          <br>
          • IP addresses
          <br>
          • Device identifiers
          <br>
          • Client identifiers
          <br>
          • Unique advertising identifiers, such as the Google Advertising ID or IDFA
          <br>
          • Usage data
        `,
        `
          <strong>Data Retention:</strong>
          <br><br>
          According to Google's information, Google anonymizes certain log data by
          removing part of the IP address after 9 months and cookie information after
          18 months.
        `,
        `
          <strong>Additional Resources:</strong>
          <br><br>
          <a href="https://www.google.com/policies/technologies/ads/" target="_blank" rel="noopener noreferrer">Google Advertising Privacy Policy</a>
          <br><br>
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>
          <br><br>
          <a href="https://privacy.google.com/businesses/adsservices/" target="_blank" rel="noopener noreferrer">Google Ads Services Information</a>
          <br><br>
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google Partner Sites Policy</a>
          <br><br>
          <a href="https://support.google.com/admob/answer/9012903" target="_blank" rel="noopener noreferrer">Ad Technology Providers</a>
        `,
        `
          <strong>Google Play Services</strong>
          <br><br>
          Google Play Services provides APIs and security services for the Android
          ecosystem. Google acts as a data controller for personal data processed
          through Google Play Services and provides users with relevant notices and
          consent options through the Android user interface.
        `,
        `
          <strong>Information that may be collected or processed:</strong>
          <br><br>
          • Device information
          <br>
          • Log information
          <br>
          • Location information
          <br>
          • Unique application numbers
          <br>
          • Local storage information
          <br>
          • Cookies and similar technologies
        `,
        `
          Google uses collected information to provide, maintain, protect, and improve
          its services, develop new services, and protect Google and its users.
          This information may also be used to provide personalized content, including
          more relevant search results and advertisements.
          <br><br>
          <strong>Additional Resources:</strong>
          <br><br>
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Google Terms of Service</a>
          <br><br>
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>
        `,
        `
          <strong>Firebase</strong>
          <br><br>
          Firebase provides services and APIs used by the App for basic analytics
          and push notifications. Depending on the Firebase services enabled,
          certain information may be collected and processed to provide and maintain
          these features.
        `,
        `
          <strong>Information that may be collected or processed:</strong>
          <br><br>
          • Advertising identifiers and other device identifiers, including the
          Google Advertising ID or IDFA
          <br>
          • Log information
        `,
        `
          <strong>Additional Resources:</strong>
          <br><br>
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Firebase Privacy and Security</a>
        `
      ]
    },
    {
      id: "sharing-information",
      title: "Sharing Your Information",
      paragraphs: [
        `
          The Developer may share information with third parties only as described
          in this Privacy Policy, including with the third-party service providers
          integrated into the App.
        `,
        `
          Information may also be disclosed in the following circumstances:
          <br><br>
          • When required by law, such as to comply with a subpoena, court order,
          or similar legal process.
          <br><br>
          • To other third parties when you have provided your prior consent.
        `
      ]
    },
    {
      id: "data-security",
      title: "Security",
      paragraphs: [
        `
          The Developer strives to use commercially acceptable means to protect
          your information. However, please remember that no method of transmission
          over the Internet or method of electronic storage is completely secure
          and reliable. Therefore, the Developer cannot guarantee the absolute
          security of your information.
        `
      ]
    },
    {
      id: "external-links",
      title: "Links to Other Sites",
      paragraphs: [
        `
          The App may contain links to external websites or third-party services.
          When you click on a third-party link, you will be directed to that external
          website.
          <br><br>
          Please note that these external websites are not operated by the Developer.
          We strongly recommend reviewing the Privacy Policy of each website you visit.
          <br><br>
          The Developer has no control over and assumes no responsibility for the
          content, privacy policies, or practices of any third-party websites or
          services.
        `
      ]
    },
    {
      id: "childrens-privacy",
      title: "Children’s Privacy",
      paragraphs: [
        `
          The App is not directed to children under the age of 13, and the Developer
          does not knowingly collect personally identifiable information from
          children under 13.
          <br><br>
          If the Developer discovers that a child under 13 has provided personal
          information, such information will be deleted as soon as reasonably possible.
          <br><br>
          If you are a parent or guardian and believe that your child has provided
          personal information through the App, please contact the Developer so that
          appropriate action can be taken.
        `
      ]
    },
    {
      id: "distribution",
      title: "Distribution",
      paragraphs: [
        `
          The only official distribution channel for the App is:
          <br><br>
          <a href="https://play.google.com/" target="_blank" rel="noopener noreferrer">Google Play Store</a>
          <br><br>
          Any other distribution method is unofficial and is not maintained or
          supported by the Developer.
          <br><br>
          This Privacy Policy applies only to copies of the App obtained through
          the official distribution channel.
        `
      ]
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to This Privacy Policy",
      paragraphs: [
        `
          The Developer may update this Privacy Policy from time to time.
          Any changes will be published on this page, and the updated date at the
          top of this policy will be revised accordingly.
          <br><br>
          You are encouraged to review this Privacy Policy periodically to stay
          informed about how your information is handled.
        `
      ]
    },
    {
      id: "contact-us",
      title: "Contact Us",
      paragraphs: [
        `
          If you have any questions, concerns, or suggestions regarding this
          Privacy Policy or the handling of your information, please contact
          the Developer:
          <br><br>
          Email:
          <a class="accent" href="mailto:bevalgames@gmail.com">bevalgames@gmail.com</a>
        `
      ]
    }
  ]
};

const DEFAULT_TERMS_OF_SERVICE = {
  updated: "Replace with the date of the latest update",
  intro: "These Terms of Service govern your use of this app. Review and adapt every section to the app's actual features, business model, supported countries, and applicable law before publishing.",
  sections: [
    {
      id: "acceptance-of-terms",
      title: "Acceptance of Terms",
      paragraphs: [
        "Explain when these terms take effect and that users must stop using the app if they do not agree. Set out any age or legal-capacity requirements that apply."
      ]
    },
    {
      id: "use-of-the-app",
      title: "Use of the App",
      paragraphs: [
        "Describe the permitted use of the app and any requirements for installation, device compatibility, accounts, or internet access."
      ]
    },
    {
      id: "license-and-restrictions",
      title: "License and Restrictions",
      paragraphs: [
        "Describe the license granted to users and any restrictions on copying, modifying, reverse engineering, redistributing, or misusing the app, subject to rights that cannot be restricted by law."
      ]
    },
    {
      id: "user-content-and-conduct",
      title: "User Content and Conduct",
      paragraphs: [
        "If users can submit content or interact with other users, describe their responsibilities, prohibited conduct, moderation process, and any applicable content rights. Remove this section if it is not relevant."
      ]
    },
    {
      id: "purchases-and-subscriptions",
      title: "Purchases and Subscriptions",
      paragraphs: [
        "Describe any in-app purchases, subscriptions, renewals, billing, cancellation, refunds, and trial terms. Make this section specific to the payment products actually offered by the app. Remove it if the app has no paid features."
      ]
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      paragraphs: [
        "Identify relevant third-party services or content, explain that their own terms may apply, and provide links where appropriate."
      ]
    },
    {
      id: "availability-and-changes",
      title: "Availability and Changes to the App",
      paragraphs: [
        "Explain that features may change and describe any planned maintenance, discontinuation, or update process. Avoid promising uninterrupted availability."
      ]
    },
    {
      id: "disclaimers",
      title: "Disclaimers",
      paragraphs: [
        "Set out any legally appropriate disclaimers for the app. Ensure they do not attempt to exclude consumer rights or other protections that cannot be waived under applicable law."
      ]
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      paragraphs: [
        "Describe any lawful limitations of liability and required exceptions. This section should be reviewed for the jurisdictions in which the app is offered."
      ]
    },
    {
      id: "changes-to-these-terms",
      title: "Changes to These Terms",
      paragraphs: [
        "Explain how users will be informed about material changes and when the updated terms become effective."
      ]
    },
    {
      id: "contact-us",
      title: "Contact Us",
      paragraphs: [
        "Add a monitored contact email address and the developer or legal entity responsible for the app."
      ]
    }
  ]
};

window.BEVAL_APPS = [
  {
    id: "two-color-maze-game",
    name: "Two-Color Maze",
    description: "Enjoy a relaxing gameplay experience with intuitive controls and increasingly challenging levels.",
    image: "assets/images/two_color_maze_poster.webp",
    playUrl: "https://play.google.com/store/apps/details?id=com.bevalgames.twocolormaze",
    privacy: DEFAULT_PRIVACY_POLICY,
    terms: DEFAULT_TERMS_OF_SERVICE
  }
];

window.BEVAL_DEFAULTS = { privacy: DEFAULT_PRIVACY_POLICY, terms: DEFAULT_TERMS_OF_SERVICE };