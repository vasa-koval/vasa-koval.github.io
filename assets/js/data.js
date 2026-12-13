window.BEVAL_SITE = {
  name: "Beval Games",
  tagline: "Our main task is to create really high-quality games.",
  accent: "#b9e7c8",
  accentStrong: "#73bd8c",
  logo: "assets/images/logo.png"
};
//
//Default placeholders
//
const DEFAULT_PRIVACY_POLICY = {
  updated: "Replace with the date of the latest update",
  intro: "This Privacy Policy explains how Beval Games handles information when you use this app. Review and replace the template text below so it accurately describes this specific app, its features, and every third-party SDK or service it uses.",
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "Describe the information this app collects or receives. Be specific about personal information, device or usage data, diagnostics, identifiers, and any information users choose to provide.",
        "If the app does not collect particular types of information, say so only after checking the app code, analytics, advertising, crash-reporting tools, and all other SDKs."
      ]
    },
    {
      id: "how-we-use-information",
      title: "How We Use Information",
      paragraphs: [
        "Explain why each collected data type is used, such as providing app features, maintaining functionality, analytics, customer support, security, or advertising. Remove purposes that do not apply."
      ]
    },
    {
      id: "permissions-and-device-access",
      title: "Permissions and Device Access",
      paragraphs: [
        "List the device permissions the app requests and explain why each permission is needed. Mention whether access is optional and how users can manage permissions in their device settings."
      ]
    },
    {
      id: "third-party-services",
      title: "Third-Party Services and Data Sharing",
      paragraphs: [
        "List the third-party services and SDK providers used by the app (for example, analytics, advertising, crash reporting, authentication, or cloud services). Explain what information may be shared and link to each provider's privacy policy where appropriate.",
        "Describe any other circumstances in which information may be disclosed. Do not state that data is never shared unless that is accurate for every integrated service."
      ]
    },
    {
      id: "data-retention-and-deletion",
      title: "Data Retention and Deletion",
      paragraphs: [
        "Explain how long information is retained, the criteria used to determine retention, and how users can request deletion. Include any account-deletion process if the app supports user accounts."
      ]
    },
    {
      id: "childrens-privacy",
      title: "Children’s Privacy",
      paragraphs: [
        "Describe whether the app is directed to children or may be used by children, the applicable age requirements, and the measures taken to comply with relevant children's privacy rules. Make sure this section matches the app's Google Play target audience and actual practices."
      ]
    },
    {
      id: "data-security",
      title: "Data Security",
      paragraphs: [
        "Describe the reasonable technical and organizational measures used to protect information. Avoid promising absolute security."
      ]
    },
    {
      id: "your-choices-and-rights",
      title: "Your Choices and Rights",
      paragraphs: [
        "Explain the choices available to users and how they can exercise applicable privacy rights, manage consent, or contact you with a request."
      ]
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "Explain that this policy may be updated, how the latest version will be published, and how the effective date will be changed."
      ]
    },
    {
      id: "contact-us",
      title: "Contact Us",
      paragraphs: [
        "Add a monitored support or privacy contact email address and the legal entity or developer name responsible for this app."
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
//
// Privacy Policies
//
const TWO_COLOR_MAZE_PRIVACY_POLICY = {
  updated: "December 6, 2026",
  isDraft: false,
  intro: [
    { text: "Beval Games", accent: true },
    ' ("Developer") built the ',
    { text: "Two-Color Maze", accent: true },
    " app as an ad-supported app. ",
    { text: "Two-Color Maze", accent: true },
    " is provided free of charge and is intended to be used as is. This Privacy Policy explains how information may be collected, used, and disclosed when you use the Service."
  ],
  sections: [
    {
      id: "overview",
      title: "1. Overview",
      paragraphs: [
        "The app uses advertising and in-app purchases to generate revenue. It uses third-party libraries and services for advertising and app functionality. These providers may collect and share information as described in their own privacy policies and in this document.",
        "Privacy policies of third-party service providers used in the app:"
      ],
      items: [
        [{ text: "Google Play Services", href: "https://policies.google.com/privacy" }],
        [{ text: "Firebase", href: "https://firebase.google.com/support/privacy" }],
        [{ text: "AdMob", href: "https://support.google.com/admob/answer/6128543" }]
      ]
    },
    {
      id: "sharing-your-information",
      title: "2. Sharing Your Information",
      paragraphs: [
        "The Developer may share personal information with third parties only as described in this Privacy Policy.",
        "Your information may be disclosed in the following circumstances:"
      ],
      items: [
        "When required by law, for example, to comply with a subpoena or a similar legal process.",
        "To another third party when you have given your prior consent."
      ]
    },
    {
      id: "information-collected-and-why",
      title: "3. What Information Is Collected and Why",
      paragraphs: [
        "The third-party services described below may process the types of information listed in their documentation. The exact information processed may depend on your device, settings, consent choices, and how the relevant service is configured in the app."
      ]
    },
    {
      id: "admob",
      title: "3.1 AdMob",
      content: [
        {
          type: "paragraph",
          text: "AdMob is Google's mobile advertising platform for app developers. For more information about Google's use of data, review Google's partner policy."
        },
        {
          type: "paragraph",
          text: "Depending on the advertising features and settings used, AdMob may process the following types of data:"
        },
        {
          type: "list",
          items: [
            "Online identifiers, including cookie identifiers.",
            "IP addresses.",
            "Device identifiers.",
            "Client identifiers.",
            "Advertising identifiers, such as the Google Advertising ID or Apple's Identifier for Advertisers (IDFA), where applicable.",
            "Usage data."
          ]
        },
        {
          type: "paragraph",
          text: { text: "Data Retention: Google's documentation has described anonymization of certain log data by removing part of the IP address after 9 months and cookie information after 18 months. Retention and anonymization practices may change; consult Google's current documentation for the latest information.", accent: false }
        },
        {
          type: "paragraph",
          text: "AdMob Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Ads Privacy Policy", href: "https://www.google.com/policies/technologies/ads/" }],
            [{ text: "Ad Settings / Opt out", href: "https://www.google.com/settings/ads" }],
            [{ text: "Google Ads Services Information", href: "https://privacy.google.com/businesses/adsservices/" }],
            [{ text: "Google Partner Sites Policy", href: "https://policies.google.com/technologies/partner-sites" }],
            [{ text: "Ad technology providers", href: "https://support.google.com/admob/answer/9012903" }]
          ]
        }
      ]
    },
    {
      id: "google-play-services",
      title: "3.2 Google Play Services",
      content: [
        {
          type: "paragraph",
          text: "Google Play Services provides APIs and security services for the Android ecosystem. Google acts as a data controller for personal data processed in Google Play Services and provides information and controls about certain data practices through Android and Google services."
        },
        {
          type: "paragraph",
          text: "Depending on the services and features used, the following types of information may be processed:"
        },
        {
          type: "list",
          items: [
            "Device information.",
            "Log information.",
            "Location information, where enabled and applicable.",
            "Unique application numbers.",
            "Local storage information.",
            "Cookies and similar technologies."
          ]
        },
        {
          type: "paragraph",
          text: "Google may use collected information to provide, maintain, protect, and improve its services, develop new services, protect Google and its users, and provide content and advertising that may be more relevant to you. The information processed depends on the Google services and settings you use."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Terms of Service", href: "https://policies.google.com/terms" }],
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }]
          ]
        }
      ]
    },
    {
      id: "firebase",
      title: "3.3 Firebase",
      content: [
        {
          type: "paragraph",
          text: "Firebase provides app development services and APIs. Depending on the Firebase products enabled and their configuration, the app may use Firebase for analytics, diagnostics, or push notifications. For more information about Google's use of data, review Google's partner policy."
        },
        {
          type: "paragraph",
          text: "The types of information that may be processed can include:"
        },
        {
          type: "list",
          items: [
            "Advertising identifiers and other app or device identifiers, where applicable.",
            "Log and diagnostic information."
          ]
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Privacy and Security in Firebase", href: "https://firebase.google.com/support/privacy" }]
          ]
        }
      ]     
    },
    {
      id: "security",
      title: "4. Security",
      paragraphs: [
        "The Developer aims to use commercially reasonable measures to protect information. However, no method of transmission over the internet or electronic storage is completely secure or reliable, and absolute security cannot be guaranteed."
      ]
    },
    {
      id: "links-to-other-sites",
      title: "5. Links to Other Sites",
      paragraphs: [
        "The Service may contain links to third-party websites. When you follow a third-party link, you will be directed to a website that is not operated by the Developer. You should review the Privacy Policy of each website you visit. The Developer has no control over and assumes no responsibility for the content, privacy policies, or practices of third-party websites or services."
      ]
    },
    {
      id: "childrens-privacy",
      title: "6. Children's Privacy",
      paragraphs: [
        "The Service is not directed to children under the age of 13, and the Developer does not knowingly collect personal information from children under 13. If the Developer becomes aware that a child under 13 has provided personal information, the Developer will take steps to delete that information. If you are a parent or guardian and believe that your child has provided personal information, please contact the Developer so that appropriate action can be taken."
      ]
    },
    {
      id: "distribution",
      title: "7. Distribution",
      content: [
        {
          type: "paragraph",
          text: "The official distribution channel for this app is the Google Play Store:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Play Store", href: "https://play.google.com/" }]
          ]
        },
        {
          type: "paragraph",
          text: "Any other method of distribution is unofficial and is not maintained by the Developer. This Privacy Policy applies to copies of the app distributed through the official channel only."
        }
      ]
    },
    {
      id: "changes-to-this-policy",
      title: "8. Changes to This Privacy Policy",
      paragraphs: [
        "This Privacy Policy may be updated from time to time. The latest version will be published on this page, and the Last updated date above will be revised when changes are made. You are encouraged to review this page periodically."
      ]
    },
    {
      id: "contact-me",
      title: "Contact Me",
      paragraphs: [
        "If you have any questions or suggestions about this Privacy Policy, please contact the Developer:",
        ["Email: ", { text: "bevalgames@gmail.com", href: "mailto:bevalgames@gmail.com", accent: true }]
      ]
    }
  ]
};


const ULTIMATE_MOD_CATALOG_PRIVACY_POLICY = {
  updated: "December 10, 2026",
  isDraft: false,
  intro: [
    { text: "Beval Games", accent: true },
    ' ("Developer") built the ',
    { text: "Ultimate Mod Catalog", accent: true },
    " app as an ad-supported application. The App is available to download free of charge and may display advertisements. It also offers an optional monthly subscription that provides access to the full mod catalog, including new mods added while the subscription is active, and removes advertisements displayed within the App. This Privacy Policy explains how information may be collected, used, stored, and disclosed when you use the App and its related services."
  ],
  sections: [
    {
      id: "overview",
      title: "1. Overview",
      paragraphs: [
        "Ultimate Mod Catalog is an Android application that allows users to browse a catalog of modifications and other community-created content for Minecraft: Bedrock Edition, commonly referred to as MCPE. The App may provide catalog descriptions, images, compatibility information, installation guidance, and links or files for downloading available content.",
        "The App uses third-party services to provide its functionality, maintain and analyze the catalog experience, diagnose technical issues, deliver push notifications, display advertisements, manage advertising privacy choices, process subscriptions, and request app reviews. These services may process information as described in this Privacy Policy and in their own privacy documentation.",
        "Some features are available without a paid subscription. An active monthly subscription unlocks access to the mods available in the catalog, including eligible new additions while the subscription remains active, and removes advertisements displayed within the App. Subscription payments are processed through Google Play."
      ],
      items: [
        [{ text: "Google Play Services and Google Privacy Policy", href: "https://policies.google.com/privacy" }],
        [{ text: "Firebase Privacy and Security", href: "https://firebase.google.com/support/privacy" }],
        [{ text: "Google Mobile Ads / AdMob", href: "https://support.google.com/admob/answer/6128543" }],
        [{ text: "Google User Messaging Platform (UMP)", href: "https://developers.google.com/admob/android/privacy" }],
        [{ text: "Google Play Billing", href: "https://developer.android.com/google/play/billing" }],
        [{ text: "Google Play In-App Review", href: "https://developer.android.com/guide/playcore/in-app-review" }]
      ]
    },
    {
      id: "sharing-your-information",
      title: "2. Sharing Your Information",
      paragraphs: [
        "Information may be shared with or processed by third-party service providers when this is necessary to operate, maintain, secure, analyze, or improve the App and its features. These providers may include Google and its services, such as Firebase, Google Mobile Ads (AdMob), the User Messaging Platform (UMP), Google Play Billing, and Google Play In-App Review. The Developer does not receive or control all information processed directly by these third-party providers.",
        "Information may also be disclosed in the following circumstances:"
      ],
      items: [
        "To service providers that process information on our behalf or provide services used by the App, including analytics, crash reporting, cloud database, push messaging, advertising, consent management, and subscription processing.",
        "When required by applicable law, regulation, legal process, or a valid request from a public authority.",
        "When reasonably necessary to protect the rights, property, safety, or security of the Developer, users, or the public; to detect or prevent fraud, abuse, or security issues; or to enforce applicable terms.",
        "To another third party when you have given your prior consent or when another lawful basis permits the disclosure."
      ]
    },
    {
      id: "information-collected-and-why",
      title: "3. What Information Is Collected and Why",
      paragraphs: [
        "The App integrates third-party software development kits (SDKs) and services. Depending on the service, its version, the App's configuration, your device and settings, and your privacy choices, these providers may collect or receive information automatically when the App is used.",
        "The categories described below are examples of information that may be processed. Not every category is necessarily collected in every session or from every user. The exact information processed depends on the features used and how the relevant SDK and service are configured."
      ]
    },
    {
      id: "admob",
      title: "3.1 AdMob",
      content: [
        {
          type: "paragraph",
          text: "Google Mobile Ads (AdMob) is Google's mobile advertising platform. The App may use AdMob to request and display advertisements to users who do not have an active subscription that removes in-App advertising."
        },
        {
          type: "paragraph",
          text: "Depending on the ads shown, your consent choices, and the advertising features and settings used, AdMob and its advertising partners may process the following types of information:"
        },
        {
          type: "list",
          items: [
            "IP address and information that may be used to estimate a general geographic region.",
            "Advertising identifiers, such as the Android Advertising ID, where available and permitted.",
            "App, device, and operating system information, including device model, language, app version, and technical identifiers.",
            "Information about ad requests, ad impressions, interactions with advertisements, and diagnostic or performance events.",
            "App usage information and other identifiers or signals used for advertising, fraud prevention, measurement, and service operation."
          ]
        },
        {
          type: "paragraph",
          text: "Advertisements may be personalized or non-personalized depending on your location, applicable legal requirements, consent choices, and available device or account settings. The Developer does not control the data practices of Google or independent advertising partners."
        },
        {
          type: "paragraph",
          text: "AdMob online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }],
            [{ text: "Google Advertising Technologies", href: "https://policies.google.com/technologies/ads" }],
            [{ text: "Google My Ad Center", href: "https://myadcenter.google.com/" }],
            [{ text: "Google Partner Sites Policy", href: "https://policies.google.com/technologies/partner-sites" }],
            [{ text: "Ad technology providers", href: "https://support.google.com/admob/answer/9012903" }]
          ]
        }
      ]
    },
    {
      id: "google-ump",
      title: "3.2 Google User Messaging Platform (UMP)",
      content: [
        {
          type: "paragraph",
          text: "The Google User Messaging Platform (UMP) SDK helps the App display applicable advertising privacy messages and manage users' advertising-related consent choices where required. It may be used to determine whether a privacy message is required and whether advertisements may be requested based on the applicable consent status."
        },
        {
          type: "paragraph",
          text: "In connection with this functionality, Google may process information such as device and app information, IP address, consent status, privacy choices, and technical information needed to provide and maintain the consent-management service. The information processed depends on Google's SDK, applicable requirements, and the App's configuration."
        },
        {
          type: "paragraph",
          text: "Where a privacy-options mechanism is presented in the App, you may use it to review or change the available advertising privacy choices. The availability and content of consent messages and privacy options may vary depending on your location and applicable requirements."
        },
        {
          type: "paragraph",
          text: "UMP online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Set up the UMP SDK for Android", href: "https://developers.google.com/admob/android/privacy" }],
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }]
          ]
        }
      ]
    },
    {
      id: "google-play-services",
      title: "3.3 Google Play Services",
      content: [
        {
          type: "paragraph",
          text: "The App may rely on Google Play services and Google Play infrastructure to support Android platform functionality and integrations such as in-app purchases and review requests. Depending on the services used, Google may process device, app, diagnostic, security, and service-interaction information in accordance with its own privacy policy."
        },
        {
          type: "paragraph",
          text: "Google may use information processed through its services to provide, maintain, protect, and improve those services, prevent abuse, and support the operation of Google Play features. The information processed depends on the Google services and settings used on your device."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Terms of Service", href: "https://policies.google.com/terms" }],
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }]
          ]
        }
      ]
    },
    {
      id: "firebase-analytics",
      title: "3.4 Firebase Analytics",
      content: [
        {
          type: "paragraph",
          text: "Firebase Analytics, provided by Google, helps the Developer understand how users interact with the App and its features. It may be used to measure app usage, understand general engagement with catalog content, evaluate feature performance, and improve the App."
        },
        {
          type: "paragraph",
          text: "Depending on the analytics events and settings configured in the App, information processed may include:"
        },
        {
          type: "list",
          items: [
            "App events and usage information, such as app launches, screen views, and interactions with app features.",
            "Events relating to catalog browsing or other actions, where those events are configured by the Developer.",
            "App instance identifiers, device identifiers, and other technical identifiers used by Google Analytics.",
            "App version, device model, operating system version, language, and general technical information.",
            "General geographic or demographic information inferred or made available by Google Analytics, where applicable."
          ]
        },
        {
          type: "paragraph",
          text: "Firebase Analytics may automatically collect certain events and app or device properties. The Developer may also configure additional events and properties. The exact information depends on the SDK configuration and the events implemented in the App."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Analytics for Firebase", href: "https://firebase.google.com/docs/analytics" }],
            [{ text: "Firebase Privacy and Security", href: "https://firebase.google.com/support/privacy" }],
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }]
          ]
        }
      ]
    },
    {
      id: "firebase-crashlytics",
      title: "3.5 Firebase Crashlytics",
      content: [
        {
          type: "paragraph",
          text: "Firebase Crashlytics, provided by Google, is used to identify application crashes, errors, and stability problems so that the Developer can investigate and improve the App."
        },
        {
          type: "paragraph",
          text: "When a crash or reportable error occurs, Crashlytics may process information such as:"
        },
        {
          type: "list",
          items: [
            "Crash details, exception types, error messages, and stack traces.",
            "App version, device model, operating system version, device state, and technical configuration.",
            "App installation identifiers and other technical identifiers used to distinguish app installations or group crash reports.",
            "Timestamps and diagnostic information related to the crash or error.",
            "Developer-provided logs or custom keys, if the relevant diagnostic features are implemented and enabled."
          ]
        },
        {
          type: "paragraph",
          text: "Crash reports are used for troubleshooting, stability monitoring, and improving the App. They are not intended to collect information that users enter into unrelated apps or services."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Firebase Crashlytics", href: "https://firebase.google.com/docs/crashlytics" }],
            [{ text: "Firebase Privacy and Security", href: "https://firebase.google.com/support/privacy" }]
          ]
        }
      ]
    },
    {
      id: "firebase-cloud-messaging",
      title: "3.6 Firebase Cloud Messaging (FCM)",
      content: [
        {
          type: "paragraph",
          text: "Firebase Cloud Messaging, provided by Google, is used to deliver push notifications and other messages relating to the App. Notifications may include information about new mods, catalog updates, announcements, or other App-related matters."
        },
        {
          type: "paragraph",
          text: "To deliver messages to an app installation, FCM may process a registration token that identifies the relevant app instance, together with technical information required for message delivery and service operation. The registration token is not intended to identify you by your real-world name, but it can identify a particular app installation for messaging purposes."
        },
        {
          type: "paragraph",
          text: "You can manage or disable push notifications through your Android device settings and the notification permissions granted to the App. Disabling notifications may prevent you from receiving catalog updates or other messages."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Firebase Cloud Messaging", href: "https://firebase.google.com/docs/cloud-messaging" }],
            [{ text: "Firebase Privacy and Security", href: "https://firebase.google.com/support/privacy" }]
          ]
        }
      ]
    },
    {
      id: "cloud-firestore",
      title: "3.7 Cloud Firestore",
      content: [
        {
          type: "paragraph",
          text: "Cloud Firestore, provided by Google, is used as a cloud database to store, retrieve, and synchronize information needed for the App's catalog and related functionality. This may include catalog entries, mod names and descriptions, categories, images or preview references, compatibility details, file information, download references, and other catalog metadata, depending on the current database structure."
        },
        {
          type: "paragraph",
          text: "When the App requests or synchronizes catalog information, Google may process technical information required to provide, secure, and maintain the database service. The information processed may depend on the database configuration, security rules, SDK behavior, and the data requested by the App."
        },
        {
          type: "paragraph",
          text: "Cloud Firestore is used to provide catalog data and App functionality. The Developer does not intend to use the catalog database to collect payment card details. Payments and subscription transactions are handled through Google Play Billing as described below."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Cloud Firestore documentation", href: "https://firebase.google.com/docs/firestore" }],
            [{ text: "Firebase Privacy and Security", href: "https://firebase.google.com/support/privacy" }]
          ]
        }
      ]
    },
    {
      id: "google-play-billing",
      title: "3.8 Google Play Billing and Subscriptions",
      content: [
        {
          type: "paragraph",
          text: "The App uses Google Play Billing to process purchases and manage the optional monthly subscription. The subscription provides access to the full mod catalog, including eligible new mods added while the subscription is active, and removes advertisements displayed within the App."
        },
        {
          type: "paragraph",
          text: "Google Play processes payment transactions using the payment method and Google account associated with your purchase. The Developer does not directly receive your full payment card details through the App. Google may process account, payment, transaction, and purchase-related information under Google's own privacy policy and payment terms."
        },
        {
          type: "paragraph",
          text: "To recognize and manage subscription benefits, the App may receive and process purchase-related information made available by Google Play Billing. Depending on the transaction and integration, this may include the purchased product identifier, purchase token, purchase state, subscription status, and information needed to determine whether access is active, renewed, expired, canceled, or otherwise changed."
        },
        {
          type: "paragraph",
          text: "This information is used to verify subscription entitlement, unlock or restore access to catalog content, remove in-App advertisements while the subscription is active, and respond to purchase or billing changes. An active subscription does not disable Firebase Analytics, Crashlytics, FCM, Firestore, or other technical services required to operate the App."
        },
        {
          type: "paragraph",
          text: "You can review, manage, or cancel your subscription through Google Play using the Google account with which you purchased it. Canceling a subscription generally stops future renewals, while access may remain available until the end of the paid billing period, subject to Google Play's terms and applicable law."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Play Billing documentation", href: "https://developer.android.com/google/play/billing" }],
            [{ text: "Manage or cancel subscriptions on Google Play", href: "https://support.google.com/googleplay/answer/7018481" }],
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }]
          ]
        }
      ]
    },
    {
      id: "google-in-app-review",
      title: "3.9 Google Play In-App Review",
      content: [
        {
          type: "paragraph",
          text: "The App may use the Google Play In-App Review API to request that Google Play display an optional rating and review interface. Google Play controls whether and when the review interface is displayed. The App cannot guarantee that a review prompt will appear whenever it is requested."
        },
        {
          type: "paragraph",
          text: "The review flow is operated by Google Play. The API does not tell the App whether you submitted a review, whether the review dialog was displayed, or what rating or comment you may have submitted. Any review that you choose to submit is handled by Google Play and is subject to Google's terms and privacy policy."
        },
        {
          type: "paragraph",
          text: "Online resources:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Play In-App Review API", href: "https://developer.android.com/guide/playcore/in-app-review" }],
            [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }]
          ]
        }
      ]
    },
    {
      id: "data-retention",
      title: "4. Data Storage and Retention",
      paragraphs: [
        "The Developer retains information under its control only for as long as reasonably necessary for the purposes described in this Privacy Policy, including operating and maintaining the App, providing the catalog, addressing technical issues, meeting legal obligations, and resolving disputes.",
        "Catalog information may be retained for as long as it is needed to operate and maintain the catalog. Diagnostic, analytics, advertising, messaging, consent, and billing-related information may be retained by Google and other service providers in accordance with their own retention policies, the services used, and the applicable configuration.",
        "The Developer does not set or control all retention periods applied by third-party service providers. For details about retention by Google services, please review the relevant provider documentation and privacy policies."
      ]
    },
    {
      id: "international-data-transfers",
      title: "5. International Data Transfers",
      paragraphs: [
        "The App uses services provided by Google and other third parties. These providers may process or store information on servers located in countries other than the country where you live. The locations and safeguards used depend on the service, its infrastructure, and applicable legal requirements.",
        "For information about how Google handles international data transfers and the safeguards that may apply, please review Google's Privacy Policy and Firebase's privacy and security documentation."
      ],
      items: [
        [{ text: "Google Privacy Policy", href: "https://policies.google.com/privacy" }],
        [{ text: "Privacy and Security in Firebase", href: "https://firebase.google.com/support/privacy" }]
      ]
    },
    {
      id: "your-choices-and-rights",
      title: "6. Your Choices and Privacy Rights",
      paragraphs: [
        "Depending on your location and applicable law, you may have rights regarding your personal information, which may include the right to request access, correction, deletion, restriction of processing, or a copy of certain information, and the right to object to or withdraw consent from certain processing activities.",
        "To submit a privacy-related request concerning information controlled by the Developer, contact us using the email address in the Contact section. We may need to verify your request before responding. Some information may be processed directly by Google or another third-party provider; requests relating to that provider's independent processing may need to be submitted to the provider through its privacy tools or procedures.",
        "You can manage or disable App notifications through your Android device settings. Where an advertising privacy-options form is made available in the App, you may use it to review or change the advertising choices supported by that form. You may also review Google's advertising controls through Google My Ad Center or your device's advertising settings.",
        "You can manage or cancel a paid subscription through Google Play. Uninstalling the App does not by itself cancel an active subscription."
      ],
      items: [
        [{ text: "Google My Ad Center", href: "https://myadcenter.google.com/" }],
        [{ text: "Google Play subscription management", href: "https://support.google.com/googleplay/answer/7018481" }]
      ]
    },
    {
      id: "security",
      title: "7. Security",
      paragraphs: [
        "The Developer aims to use commercially reasonable measures to protect information under its control. Third-party providers may also apply security measures to the services they operate. However, no method of transmission over the internet or electronic storage is completely secure or reliable, and absolute security cannot be guaranteed.",
        "You should use the App and download files only from sources you consider trustworthy, keep your device and applications up to date, and take reasonable precautions to protect your device and personal information."
      ]
    },
    {
      id: "links-and-third-party-content",
      title: "8. Links, Downloads, and Third-Party Content",
      paragraphs: [
        "The App's catalog may contain links to third-party websites, file-hosting services, or other external resources. Some modifications or related files may be provided or hosted by third parties rather than directly by the Developer.",
        "When you follow an external link or download content from a third-party service, you may be interacting with a service that is not operated or controlled by the Developer. That service may receive technical information, such as your IP address, device or browser information, and information about the request, and may use cookies or similar technologies where applicable.",
        "You should review the privacy policy and terms of each third-party website or service before using it. The Developer has no control over and assumes no responsibility for the privacy policies, data collection practices, security, or content of third-party websites, hosting services, or file providers."
      ]
    },
    {
      id: "childrens-privacy",
      title: "9. Children's Privacy",
      paragraphs: [
        "The App is not directed to children under the age of 13, and the Developer does not knowingly collect personal information directly from children under 13. If the Developer becomes aware that a child under 13 has provided personal information directly to the Developer, the Developer will take reasonable steps to delete that information.",
        "Some countries have different minimum ages or additional requirements for processing children's personal information. Where applicable law requires a higher age threshold or parental consent, those requirements apply. If you are a parent or guardian and believe that a child has provided personal information to the Developer, please contact us so that the matter can be reviewed."
      ]
    },
    {
      id: "distribution",
      title: "10. Distribution",
      content: [
        {
          type: "paragraph",
          text: "The official distribution channel for the App is the Google Play Store:"
        },
        {
          type: "list",
          items: [
            [{ text: "Google Play Store", href: "https://play.google.com/" }]
          ]
        },
        {
          type: "paragraph",
          text: "Any other method of distribution is unofficial and is not maintained by the Developer. This Privacy Policy applies to the official version of the App distributed through Google Play. Copies obtained from unofficial sources may have been modified and may include different code, services, or data practices. The Developer cannot verify or take responsibility for such copies."
        }
      ]
    },
    {
      id: "changes-to-this-policy",
      title: "11. Changes to This Privacy Policy",
      paragraphs: [
        "This Privacy Policy may be updated from time to time to reflect changes in the App, its catalog, subscription features, third-party SDKs and services, data practices, or applicable legal requirements.",
        "The latest version will be published on this page, and the Last updated date above will be revised when changes are made. Where required by applicable law, we will provide additional notice of material changes. You are encouraged to review this page periodically."
      ]
    },
    {
      id: "contact-me",
      title: "12. Contact the Developer",
      paragraphs: [
        "If you have any questions, concerns, or requests about this Privacy Policy or the processing of information in connection with Ultimate Mod Catalog, please contact the Developer:",
        ["Email: ", { text: "bevalgames@gmail.com", href: "mailto:bevalgames@gmail.com", accent: true }]
      ]
    }
  ]
};

//
// TERMS OF SERVICE
//
const TWO_COLOR_MAZE_TERMS_OF_SERVICE = {
  updated: "December 7, 2026",
  isDraft: false,
  intro: "These Terms of Service govern your access to and use of Two-Color Maze, an Android puzzle game developed and published under the name Beval Games by an individual developer based in Ukraine (the \"Developer\", \"we\", \"us\", or \"our\"). By downloading, installing, accessing, or using the Game, you agree to these Terms. Please read them carefully before using the Game.",
  sections: [
    {
      id: "acceptance-of-terms",
      title: "Acceptance of Terms",
      paragraphs: [
        "By downloading, installing, accessing, or using Two-Color Maze (the \"Game\"), you agree to be bound by these Terms of Service (the \"Terms\"). If you do not agree with these Terms, you must not use the Game and should uninstall it from your device.",
        "You must have the legal capacity to enter into a binding agreement under the laws applicable to you. If you are under the age of legal majority in your country, your parent or legal guardian must review and accept these Terms on your behalf and supervise your use of the Game. Any additional age restrictions and parental-consent requirements imposed by applicable law continue to apply.",
        "These Terms form an agreement between you and the Developer and are separate from any agreement you may have with Google Play or other third-party service providers."
      ]
    },

    {
      id: "about-the-game",
      title: "About the Game",
      paragraphs: [
        "Two-Color Maze is a single-player puzzle game for Android devices. The Game allows players to navigate maze levels, solve puzzles, switch between character colors, and access different visual themes.",
        "Core gameplay is designed to be available without an internet connection. However, certain features, including advertisements, analytics, push notifications, one-time purchases, purchase verification, and achievements, may require an active internet connection and may not always be available.",
        "The Game does not require you to create a separate Beval Games account to access its basic gameplay. Optional features provided by third-party services may require an account with the relevant service provider."
      ]
    },

    {
      id: "license-and-restrictions",
      title: "License and Restrictions",
      paragraphs: [
        "Subject to your compliance with these Terms, the Developer grants you a limited, personal, non-exclusive, and non-transferable license to download, install, and use the Game for your own personal, non-commercial entertainment purposes on compatible Android devices.",
        "All rights not expressly granted to you under these Terms remain with the Developer or the respective rights holders.",
        "You must not, to the extent permitted by applicable law: copy, reproduce, distribute, sell, rent, sublicense, or commercially exploit the Game or its content; modify, adapt, translate, or create derivative works of the Game; reverse engineer, decompile, or disassemble the Game, except where such restrictions are prohibited by applicable law; remove or alter copyright, trademark, or other proprietary notices; interfere with the Game's operation, security, or integrity; or use the Game in violation of applicable laws or regulations.",
        "Nothing in these Terms restricts rights that cannot legally be restricted under applicable law."
      ]
    },

    {
      id: "acceptable-use",
      title: "Acceptable Use",
      paragraphs: [
        "You agree to use the Game responsibly and only for its intended purposes. You must not attempt to manipulate gameplay, exploit bugs or vulnerabilities, interfere with achievements or other game features, introduce malicious software, or disrupt the operation of the Game or its associated services.",
        "We reserve the right to investigate suspected misuse and take reasonable measures to protect the Game, its users, and its infrastructure, including restricting access where necessary and legally permitted."
      ]
    },

    {
      id: "intellectual-property",
      title: "Intellectual Property",
      paragraphs: [
        "The Game and its original content, including its source code, graphics, visual design, animations, sounds, music, levels, logos, branding, and other materials, are owned by or licensed to the Developer and are protected by applicable intellectual property laws.",
        "Downloading or using the Game does not transfer ownership of any intellectual property rights to you. You may use the Game only within the scope of the license granted under these Terms.",
        "Third-party names, trademarks, services, and materials remain the property of their respective owners."
      ]
    },

    {
      id: "third-party-services",
      title: "Third-Party Services",
      paragraphs: [
        "The Game integrates services provided by third parties to support its functionality, performance, advertising, and optional features. These services may include:",
        "Firebase Analytics, provided by Google, to help us understand how the Game is used and improve its functionality.",
        "Firebase Crashlytics, provided by Google, to identify application crashes, technical issues, and stability problems.",
        "Firebase Cloud Messaging (FCM), provided by Google, to deliver push notifications and other relevant messages.",
        "Google Mobile Ads (AdMob), provided by Google, to display advertisements to users who have not purchased the Premium unlock.",
        "Google Play Games Services, provided by Google, to support optional gaming features such as achievements.",
        "Google Play Billing, provided by Google, to process one-time in-app purchases and related transactions.",
        "Your use of these third-party services may be subject to their respective terms, privacy policies, availability requirements, and technical limitations. We do not control services operated by third parties and cannot guarantee their uninterrupted availability or continued compatibility with the Game.",
        "Third-party services may be modified, restricted, or discontinued by their providers. Where such changes affect the Game, we may modify or disable the associated features, subject to applicable law and your statutory rights."
      ]
    },

    {
      id: "advertisements",
      title: "Advertisements",
      paragraphs: [
        "The free version of the Game may display advertisements provided by Google Mobile Ads (AdMob) and its advertising partners.",
        "Advertisements may be personalized or non-personalized depending on your location, applicable legal requirements, consent choices, and available device or account settings.",
        "Purchasing the Premium unlock disables advertisements displayed within the Game. This benefit applies after the purchase has been successfully verified and activated.",
        "Third-party advertisements may contain links to external websites, applications, or services. Any interaction with advertisers or external services is between you and the relevant third party and may be governed by separate terms and privacy policies.",
        "The presence of an advertisement does not necessarily constitute an endorsement or recommendation by Beval Games. We are not responsible for the availability, accuracy, content, products, or services offered by third-party advertisers, subject to any liability that cannot be excluded under applicable law."
      ]
    },

    {
      id: "push-notifications",
      title: "Push Notifications",
      paragraphs: [
        "The Game may use Firebase Cloud Messaging to deliver notifications relating to the Game, including reminders, updates, and other relevant information.",
        "Notifications are subject to device compatibility, network availability, operating system permissions, and the availability of third-party messaging services.",
        "You can manage or disable push notifications through your Android device settings, including the notification permissions granted to the Game."
      ]
    },

    {
      id: "privacy-and-data-protection",
      title: "Privacy and Data Protection",
      paragraphs: [
        "Your privacy is important to us. The Game uses third-party services, including Firebase Analytics, Firebase Crashlytics, Firebase Cloud Messaging, Google Mobile Ads, and Google Play Games Services, which may process certain information in connection with the operation, analysis, security, advertising, and improvement of the Game.",
        "Google Mobile Ads may process information for advertising purposes when advertisements are displayed to users who have not purchased the Premium unlock. Purchasing Premium does not necessarily disable analytics, crash reporting, push notifications, achievements, or other technical services.",
        "Information about the types of data processed, purposes of processing, applicable legal bases, third-party recipients, data retention periods, international data transfers, and your privacy rights is described in our Privacy Policy.",
        "Our Privacy Policy is available at: https://vasa-koval.github.io/privacy.html?app=two-color-maze-game",
        "The processing of personal data is governed by our Privacy Policy and applicable data protection legislation, including the General Data Protection Regulation (GDPR) where applicable and Ukrainian personal data protection laws.",
        "These Terms do not replace the Privacy Policy, constitute consent to personal data processing where separate consent is legally required, or limit your rights under applicable data protection legislation."
      ]
    },

    {
      id: "one-time-purchases-and-premium-features",
      title: "One-Time Purchases and Premium Features",
      paragraphs: [
        "The Game may offer an optional Premium unlock as a one-time, non-consumable in-app purchase. This purchase provides access to all color themes included in the Premium feature set and disables advertisements displayed within the Game.",
        "The Premium unlock is a single purchase. It is not a subscription and does not involve automatic renewal, recurring billing, or periodic charges.",
        "The Game's basic gameplay remains available without purchasing Premium. The Premium unlock is optional and is not required to complete the core gameplay experience.",
        "Before completing a purchase, you will be shown the applicable price, currency, and purchase details through Google Play. The payment is processed by Google Play using the payment method associated with your Google account.",
        "Beval Games does not directly process or store your full payment card details. Google Play's applicable payment terms and billing procedures apply to the transaction.",
        "After a successful purchase has been verified, Premium benefits are activated in the Game. The purchase grants access to the Premium features without a recurring payment or expiration date, subject to the continued availability of the Game and applicable law.",
        "The Premium purchase is associated with the Google account used to complete the transaction. To access previously purchased Premium features after reinstalling the Game or moving to another compatible device, you must use the same Google account and the purchase must be successfully recognized by Google Play and the Game.",
        "If a completed purchase is not reflected in the Game, you may contact us using the contact details below. We will make reasonable efforts to help resolve purchase verification or activation issues.",
        "Uninstalling the Game or removing it from your device does not automatically cancel or invalidate a completed purchase. However, access to the purchased features depends on the continued availability of the Game, compatible devices, Google Play services, and the validity of the purchase.",
        "The Premium unlock covers the features and content included in the Premium offer at the time of purchase. Any separately released products or content not included in that offer may be subject to separate purchase conditions.",
        "Refund requests for purchases made through Google Play may be submitted through Google Play's refund procedures. We may assist with purchase-related issues through our contact email. Refunds, cancellations, and revocation of purchased access are handled in accordance with applicable Google Play policies and mandatory consumer protection laws.",
        "We may restrict access to Premium features if a transaction is reversed, refunded, identified as fraudulent, or otherwise invalid, to the extent permitted by applicable law.",
        "Nothing in this section excludes or limits your statutory consumer rights, including rights relating to digital content, conformity, remedies, cancellation, refunds, or withdrawal."
      ]
    },

    {
      id: "availability-and-updates",
      title: "Availability and Updates",
      paragraphs: [
        "We make reasonable efforts to maintain the functionality and availability of the Game. However, we do not guarantee that the Game or any particular feature will be available at all times, uninterrupted, error-free, or compatible with every Android device or operating system version.",
        "We may release updates to introduce new features, improve performance, fix bugs, address security issues, or maintain compatibility with operating system changes and third-party services.",
        "Certain updates may be necessary for the Game to continue functioning properly. You may be required to install updates to access certain features or continue using supported versions of the Game.",
        "We reserve the right to modify, suspend, restrict, or discontinue individual features or the Game as a whole where reasonably necessary. Where such changes materially affect purchased Premium features or your rights, we will provide any notice or remedies required by applicable law.",
        "We do not promise uninterrupted availability of third-party services integrated into the Game."
      ]
    },

    {
      id: "consumer-rights",
      title: "Consumer Rights",
      paragraphs: [
        "If you are a consumer, these Terms do not affect any mandatory rights or protections granted to you under the laws of your country of residence.",
        "Consumers in Ukraine retain applicable statutory rights relating to digital content and digital services, including rights concerning conformity, supply, updates, remedies, and termination as provided under Ukrainian law.",
        "Where applicable, consumers in the European Economic Area and the United Kingdom also retain their statutory rights relating to digital content and digital services, including applicable rights concerning conformity, updates, remedies, price reductions, contract termination, refunds, and withdrawal.",
        "Any legally applicable withdrawal rights and exceptions concerning the immediate supply of digital content are governed by applicable law and the disclosures and consents obtained during the relevant purchase process.",
        "Nothing in these Terms is intended to exclude, restrict, or waive any consumer right that cannot legally be excluded, restricted, or waived under applicable law."
      ]
    },

    {
      id: "disclaimers",
      title: "Disclaimers",
      paragraphs: [
        "To the maximum extent permitted by applicable law, the Game is provided on an as-available basis. We do not guarantee that the Game will always operate without interruptions, defects, errors, or compatibility issues.",
        "We make reasonable efforts to maintain and improve the Game, but we cannot guarantee that all bugs, technical issues, or interruptions will be identified or corrected immediately.",
        "Nothing in these Terms excludes or limits any warranty, guarantee, or statutory protection that cannot legally be excluded or limited under applicable law."
      ]
    },

    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      paragraphs: [
        "To the maximum extent permitted by applicable law, the Developer shall not be liable for indirect, incidental, special, or consequential losses arising from your use of, or inability to use, the Game, including loss of profits, business opportunities, or data, where such exclusions are legally permitted.",
        "We are not responsible for interruptions, errors, or failures caused by circumstances outside our reasonable control, including device malfunctions, internet connectivity problems, operating system changes, or interruptions of third-party services.",
        "Nothing in these Terms excludes or limits liability for fraud, intentional misconduct, gross negligence, death or personal injury where such exclusion is prohibited, or any other liability that cannot legally be excluded or limited.",
        "Where you are a consumer, all limitations of liability in these Terms apply only to the extent permitted by mandatory consumer protection laws in your jurisdiction."
      ]
    },

    {
      id: "suspension-and-termination",
      title: "Suspension and Termination",
      paragraphs: [
        "You may stop using the Game at any time by uninstalling it from your device.",
        "We may restrict or suspend access to the Game or certain features if reasonably necessary to protect the Game, comply with legal obligations, address security concerns, or respond to serious violations of these Terms.",
        "Where reasonably practicable and legally required, we will provide notice of significant restrictions or termination.",
        "If access to purchased Premium features is terminated by us for reasons not attributable to your actions, any applicable refund or other consumer remedies will be provided in accordance with applicable law.",
        "Termination does not affect rights or obligations that arose before termination, including mandatory consumer rights relating to purchased digital content."
      ]
    },

    {
      id: "changes-to-these-terms",
      title: "Changes to These Terms",
      paragraphs: [
        "We may update these Terms from time to time to reflect changes in the Game, its features, purchase offerings, business practices, third-party services, or applicable legal requirements.",
        "When we make material changes, we will provide reasonable notice through the Game, its Google Play listing, or another appropriate communication method where practicable and required by law.",
        "The updated version will include a revised update date and will become effective on the date indicated in the revised Terms.",
        "Changes to these Terms will not retroactively remove rights associated with completed purchases except where permitted by applicable law.",
        "Your continued use of the Game after the updated Terms become effective constitutes acceptance of the revised Terms only to the extent permitted by applicable law. If you do not agree with the changes, you should stop using the Game."
      ]
    },

    {
      id: "governing-law-and-disputes",
      title: "Governing Law and Disputes",
      paragraphs: [
        "These Terms are governed by the laws of Ukraine, without prejudice to mandatory consumer protection laws that apply in your country of residence.",
        "Any dispute arising from these Terms should, where possible, first be addressed by contacting us so that we can attempt to resolve the matter informally.",
        "If a dispute cannot be resolved informally, it may be brought before the competent courts in accordance with applicable law. Nothing in these Terms deprives consumers of the right to bring proceedings before courts that have jurisdiction under mandatory consumer protection laws."
      ]
    },

    {
      id: "contact-us",
      title: "Contact Us",
      paragraphs: [
        "If you have questions, concerns, or requests relating to these Terms or Two-Color Maze, you can contact the Developer using the details below.",
        "Developer / Publishing Name: Beval Games.",
        "Developer Type: Individual developer.",
        "Country: Ukraine.",
        "Legal Name: Kovalenko Vasyl Mykhailovych.",
        "Contact Address: 30 Osypa Sorokhteia St., Apt. 111, Ivano-Frankivsk, 76014, Ukraine.",
        "Contact Telephone:",
        { text: "+380964528872", href: "tel:+380964528872" },
        "Contact Email:",
        { text: "bevalgames@gmail.com", href: "mailto:bevalgames@gmail.com" },
        "Privacy Policy:",
        { text: "https://vasa-koval.github.io/privacy.html?app=two-color-maze-game", href: "https://vasa-koval.github.io/privacy.html?app=two-color-maze-game" }
      ]
    }
  ]
};

const ULTIMATE_MOD_CATALOG_TERMS_OF_SERVICE = {
  updated: "December 10, 2026",
  isDraft: false,
  intro: "These Terms of Service govern your access to and use of the Ultimate Mod Catalog for MCPE application (the \"App\"), an Android application developed and published under the name Beval Games by an individual developer based in Ukraine (the \"Developer\", \"we\", \"us\", or \"our\"). The App provides a catalog of modifications and related downloadable content for Minecraft: Bedrock Edition, commonly referred to as MCPE. By downloading, installing, accessing, or using the App, you agree to these Terms. Please read them carefully before using the App.",
  sections: [
    {
      id: "acceptance-of-terms",
      title: "Acceptance of Terms",
      paragraphs: [
        "By downloading, installing, accessing, or using the App, you agree to be bound by these Terms of Service (the \"Terms\"). If you do not agree with these Terms, you must not use the App and should uninstall it from your device.",
        "You must have the legal capacity to enter into a binding agreement under the laws applicable to you. If you are under the age of legal majority in your country, your parent or legal guardian must review and accept these Terms on your behalf and supervise your use of the App. Any additional age restrictions and parental-consent requirements imposed by applicable law continue to apply.",
        "These Terms form an agreement between you and the Developer and are separate from any agreement you may have with Google Play, Mojang, Microsoft, or other third-party service providers."
      ]
    },
    {
      id: "about-the-app",
      title: "About the App",
      paragraphs: [
        "Ultimate Mod Catalog for MCPE is an Android application designed to help users discover, browse, and access modifications and other community-created content intended for Minecraft: Bedrock Edition, commonly referred to as MCPE. The App acts as a catalog and access point for this content; it is not the Minecraft game itself and does not replace the official Minecraft application.",
        "Depending on the items available in the catalog, the App may feature Minecraft mods, add-ons, maps, texture packs, resource packs, skins, and other related downloadable content. A catalog entry may include a title, description, images or previews, supported Minecraft versions, file information, requirements, and installation guidance. The information and materials provided may differ from one entry to another, and not every entry will necessarily include all of these details.",
        "The App may let users browse catalog entries, view information about individual items, and download files or follow links to download locations. The availability of a download, the file format, and the method used to open or import it depend on the relevant catalog entry, the user's Android device, and the installed version of Minecraft: Bedrock Edition. Where supported, downloaded content may need to be opened or imported through Minecraft or another compatible application. The App does not guarantee that every file can be installed automatically or that every installation method will work on every device.",
        "The App may provide information intended to help users determine whether a modification is suitable for their device or Minecraft version. Such information is provided for convenience and may be supplied by content creators, hosting services, or other third parties. You should review the requirements and installation instructions for each item before downloading or using it.",
        "You are responsible for having a compatible, legally obtained version of Minecraft: Bedrock Edition and for ensuring that downloaded content is used in accordance with the applicable creator or rights-holder terms. The App does not grant a license to Minecraft or to third-party content merely by making that content available in the catalog.",
        "Catalog information, downloads, and certain other features require an internet connection. Other features, including advertisements, analytics, push notifications, subscription verification, and in-app review requests, may also depend on internet access, device settings, and the availability of Google or other third-party services."
      ]
    },
    {
      id: "license-and-restrictions",
      title: "License and Restrictions",
      paragraphs: [
        "Subject to your compliance with these Terms, the Developer grants you a limited, personal, non-exclusive, non-transferable, and revocable license to download, install, and use the App for your personal, non-commercial purposes on compatible Android devices.",
        "This license applies to the App and does not transfer ownership of, or grant you any additional rights in, Minecraft, third-party modifications, downloadable files, trademarks, or other content made available through the App. Your use of third-party content may also be subject to separate terms or licenses established by its respective creator or rights holder.",
        "You must not, to the extent permitted by applicable law: copy, reproduce, distribute, sell, rent, sublicense, or commercially exploit the App or its original content; modify, adapt, translate, or create derivative works of the App; reverse engineer, decompile, or disassemble the App, except where such restrictions are prohibited by applicable law; remove or alter copyright, trademark, or other proprietary notices; interfere with the App's operation, security, or integrity; bypass subscription restrictions or other access controls; or use the App in violation of applicable laws or regulations.",
        "Nothing in these Terms restricts rights that cannot legally be restricted under applicable law."
      ]
    },
    {
      id: "acceptable-use",
      title: "Acceptable Use",
      paragraphs: [
        "You agree to use the App responsibly and only for its intended purposes. You must not attempt to manipulate subscription status, circumvent payment or access controls, abuse or disrupt the App or its backend services, introduce malicious software, or exploit bugs or vulnerabilities.",
        "You must not use the App to distribute malware, infringing material, or content that violates the rights of others or applicable law. You must not use the App or its catalog to unlawfully copy, re-upload, sell, or redistribute third-party modifications or files. You are responsible for ensuring that your use, installation, modification, and any further distribution of downloaded content is permitted by the applicable license and law.",
        "You must not attempt to interfere with catalog data, download links, backend services, or the security and availability of the App, including through automated requests, unauthorized access, or other abusive activity.",
        "We reserve the right to investigate suspected misuse and take reasonable measures to protect the App, its users, content, and infrastructure, including restricting access where necessary and legally permitted."
      ]
    },
    {
      id: "mods-and-third-party-content",
      title: "Mods and Third-Party Content",
      paragraphs: [
        "The catalog may include modifications, add-ons, maps, textures, resource packs, skins, and other content created, published, or supplied by third parties. Depending on the item, the App may display information and materials such as a name, description, screenshots, preview images, version requirements, file details, or installation instructions. These materials may be supplied by the relevant creator, rights holder, hosting provider, or another source.",
        "Unless expressly stated otherwise, third-party modifications and related materials are not created, owned, controlled, or endorsed by the Developer. The Developer does not claim ownership of third-party modifications or other materials. Names, trademarks, images, descriptions, files, and other materials belonging to third parties remain the property of their respective owners. Their appearance in the catalog does not transfer ownership or grant you rights beyond those provided by the applicable creator or rights holder.",
        "Each modification may be subject to its own license, permissions, requirements, or restrictions. These may govern installation, personal use, modification, copying, redistribution, or commercial use. A subscription to the App does not replace or override those terms. You are responsible for reviewing and complying with any applicable license or conditions before using or sharing third-party content.",
        "Compatibility may depend on the Minecraft: Bedrock Edition version, Android version, device capabilities, available storage, other installed modifications, and requirements stated by the creator. Catalog information about compatibility is provided for guidance and may not always reflect later updates to Minecraft, Android, or the content itself. We do not guarantee that a particular item will work on your device or with every version of Minecraft: Bedrock Edition.",
        "Downloading, importing, or using modifications may affect Minecraft worlds, saved data, game performance, device storage, or game stability. Some files may require additional steps or another compatible application to open or import. You are responsible for reviewing the available instructions, checking compatibility, keeping backups of important worlds and data, and deciding whether to download, install, or use a particular item.",
        "We may take reasonable steps to review and maintain catalog entries, but we do not guarantee that every description, image, file, link, compatibility statement, or other item of third-party information is complete, accurate, current, safe, or free from errors. We may update, restrict, replace, or remove catalog entries or access to third-party content where reasonably necessary, including in response to technical issues, rights-holder requests, legal requirements, or changes in availability.",
        "If you believe that content available through the App infringes your rights or the rights of another person, you may contact us using the contact details in the Contact Us section and identify the relevant content and the basis of your concern. We may review the request and take action where appropriate or required by law."
      ]
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      paragraphs: [
        "The App and its original content, including its source code, original graphics, visual design, interface, logos, branding, and other materials created by or licensed to the Developer, are protected by applicable intellectual property laws.",
        "Downloading or using the App does not transfer ownership of any intellectual property rights to you. You may use the App only within the scope of the license granted under these Terms.",
        "Minecraft, Minecraft: Bedrock Edition, and related names, brands, and assets are the property of their respective rights holders, including Mojang and Microsoft. Third-party modifications and other materials remain the property of their respective creators or rights holders."
      ]
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      paragraphs: [
        "The App integrates services provided by third parties to support its functionality, content delivery, performance, advertising, purchase processing, and optional features. These services include:",
        "Firebase Analytics, provided by Google, to help us understand how users interact with the App, which features or catalog areas are used, and how the App performs so that we can evaluate and improve the user experience.",
        "Firebase Crashlytics, provided by Google, to collect and report technical diagnostic information about application crashes and errors so that we can identify, investigate, and fix stability issues.",
        "Firebase Cloud Messaging (FCM), provided by Google, to send push notifications, which may include information about new mods, catalog updates, announcements, or other App-related matters, subject to your device and notification settings.",
        "Cloud Firestore, provided by Google, to store, retrieve, and synchronize catalog entries, descriptions, metadata, and other information needed to provide and maintain the App's catalog and related functionality.",
        "Google Mobile Ads (AdMob), provided by Google, to request and display advertisements to users who do not have an active subscription that removes in-App advertising.",
        "Google User Messaging Platform (UMP), provided by Google, to display applicable advertising privacy messages and collect or manage users' advertising-related consent choices where required.",
        "Google Play Billing, provided by Google, to process subscription purchases and renewals and to help the App recognize whether a subscription is active and which subscription benefits are available.",
        "Google Play In-App Review, provided by Google, to let the App request an optional review prompt through Google Play. Google Play controls whether and when the review prompt is displayed, and the App cannot guarantee that a prompt will appear whenever it is requested.",
        "Your use of these third-party services may be subject to their respective terms, privacy policies, availability requirements, and technical limitations. We do not control services operated by third parties and cannot guarantee their uninterrupted availability or continued compatibility with the App.",
        "Third-party services may be modified, restricted, or discontinued by their providers. Where such changes affect the App, we may modify or disable the associated features, subject to applicable law and your statutory rights."
      ]
    },
    {
      id: "advertisements",
      title: "Advertisements",
      paragraphs: [
        "The free version of the App may display advertisements provided by Google Mobile Ads (AdMob) and its advertising partners.",
        "Advertisements may be personalized or non-personalized depending on your location, applicable legal requirements, privacy choices, consent status, and available device or account settings. The Google User Messaging Platform may be used to present applicable privacy messages and manage consent choices.",
        "An active subscription removes advertisements displayed within the App. This benefit is activated after the subscription has been successfully processed and its active status has been recognized by the App. When the subscription expires or otherwise ceases to grant access, advertisements may be displayed again.",
        "Third-party advertisements may contain links to external websites, applications, or services. Any interaction with advertisers or external services is between you and the relevant third party and may be governed by separate terms and privacy policies.",
        "The presence of an advertisement does not necessarily constitute an endorsement or recommendation by Beval Games. We are not responsible for the availability, accuracy, content, products, or services offered by third-party advertisers, subject to any liability that cannot be excluded under applicable law."
      ]
    },
    {
      id: "push-notifications",
      title: "Push Notifications",
      paragraphs: [
        "The App may use Firebase Cloud Messaging to deliver notifications relating to the App, including catalog updates, new content, announcements, and other relevant information.",
        "Notifications are subject to device compatibility, network availability, operating system permissions, and the availability of third-party messaging services. We do not guarantee that every notification will be delivered or received.",
        "You can manage or disable push notifications through your Android device settings, including the notification permissions granted to the App."
      ]
    },
    {
      id: "privacy-and-data-protection",
      title: "Privacy and Data Protection",
      paragraphs: [
        "Your privacy is important to us. The App uses third-party services, including Firebase Analytics, Firebase Crashlytics, Firebase Cloud Messaging, Cloud Firestore, Google Mobile Ads, Google User Messaging Platform, Google Play Billing, and Google Play In-App Review, which may process certain information in connection with the operation, analysis, security, catalog delivery, advertising, purchase processing, and improvement of the App.",
        "Google Mobile Ads may process information for advertising purposes when advertisements are displayed. The Google User Messaging Platform may be used to present applicable privacy messages and manage users' advertising-related privacy choices.",
        "An active subscription removes in-App advertisements, but it does not necessarily disable analytics, crash reporting, push notifications, catalog services, purchase verification, or other technical services used to operate the App.",
        "Information about the types of data processed, purposes of processing, applicable legal bases, third-party recipients, data retention periods, international data transfers, and your privacy rights is described in our Privacy Policy.",
        "Our Privacy Policy is available at: https://vasa-koval.github.io/privacy.html?app=ultimate-mod-catalog-app",
        "The processing of personal data is governed by our Privacy Policy and applicable data protection legislation, including the General Data Protection Regulation (GDPR) where applicable and Ukrainian personal data protection laws.",
        "These Terms do not replace the Privacy Policy, constitute consent to personal data processing where separate consent is legally required, or limit your rights under applicable data protection legislation."
      ]
    },
    {
      id: "monthly-subscription-and-premium-features",
      title: "Monthly Subscription and Premium Features",
      paragraphs: [
        "The App offers an optional monthly subscription that unlocks access to all mods available through the App's catalog and removes all advertisements displayed within the App. The subscription also covers new mods added to the catalog while your subscription remains active, so that you can access newly added catalog content without making a separate purchase for each mod.",
        "While your subscription is active and recognized by the App, you may access all mods and other catalog content made available through the App, including eligible new additions. This access is subject to the continued availability of each item, its technical compatibility, and any applicable third-party rights or license conditions. A subscription does not guarantee that a particular mod will remain in the catalog indefinitely.",
        "The subscription is a recurring subscription, not a one-time purchase. Unless you cancel it, it automatically renews for successive monthly billing periods. The applicable price, currency, billing period, and other purchase details are displayed by Google Play before you confirm the purchase.",
        "The initial payment is processed when you confirm the subscription through Google Play. Subsequent renewal payments are generally charged at the beginning of each renewal period using the payment method associated with your Google account, subject to Google Play's billing procedures and applicable law.",
        "The payment is processed by Google Play. Beval Games does not directly process or store your full payment card details. Google Play's applicable payment terms, subscription procedures, and billing policies apply to the transaction.",
        "You can cancel your subscription through the Google Play subscriptions settings associated with the Google account used to purchase it. Cancellation stops future automatic renewals. Unless Google Play or applicable law provides otherwise, you retain access to subscription benefits until the end of the billing period that has already been paid for.",
        "Uninstalling the App, deleting its data, or removing it from your device does not automatically cancel your subscription. You must cancel it separately through Google Play if you do not want it to renew.",
        "The subscription is associated with the Google account used to complete the transaction. To access subscription benefits after reinstalling the App or moving to another compatible device, you must use the relevant Google account and the subscription must be successfully recognized by Google Play and the App.",
        "Access to the full catalog and the advertisement-removal benefit depends on the subscription remaining active and being successfully recognized by the App. If a subscription expires, is canceled and reaches the end of its paid period, is refunded, or otherwise ceases to provide entitlement, access to the full catalog under the subscription may end and advertisements may be displayed again. This does not necessarily delete files that you previously downloaded or determine whether you may continue using them; continued use of downloaded third-party content remains subject to the applicable creator or rights-holder terms.",
        "The subscription grants access to eligible content through the App while the subscription is active. It does not transfer ownership of any modification or other third-party content, and it does not grant rights beyond those provided by the relevant creator or rights holder. Continued use or redistribution of downloaded third-party files may be subject to separate licenses or conditions.",
        "If a completed subscription purchase is not reflected in the App, you may contact us using the details below. We will make reasonable efforts to help resolve purchase verification or activation issues.",
        "Refund requests for subscriptions purchased through Google Play may be submitted through Google's refund procedures. Canceling a subscription does not, by itself, mean that a refund will be issued. Refunds, cancellations, and revocation of subscription access are handled in accordance with applicable Google Play policies and mandatory consumer protection laws.",
        "We may restrict subscription benefits if a transaction is reversed, refunded, identified as fraudulent, or otherwise invalid, to the extent permitted by applicable law.",
        "Nothing in this section excludes or limits your statutory consumer rights, including rights relating to digital content, digital services, conformity, remedies, cancellation, refunds, or withdrawal."
      ]
    },
    {
      id: "availability-and-updates",
      title: "Availability and Updates",
      paragraphs: [
        "We make reasonable efforts to maintain the functionality and availability of the App and its catalog. However, we do not guarantee that the App, any particular modification, catalog entry, download, link, or feature will be available at all times, uninterrupted, error-free, or compatible with every Android device or Minecraft version.",
        "We may add, update, replace, restrict, or remove catalog entries and content, including newly released modifications, for technical, operational, licensing, security, or legal reasons. A subscription does not guarantee that a specific modification will remain available indefinitely.",
        "We may release App updates to introduce new features or catalog functionality, improve performance, fix bugs, address security issues, or maintain compatibility with operating system changes and third-party services.",
        "Certain updates may be necessary for the App to continue functioning properly. You may be required to install updates to access certain features or continue using supported versions of the App.",
        "We reserve the right to modify, suspend, restrict, or discontinue individual features or the App as a whole where reasonably necessary. Where such changes materially affect paid subscription benefits or your rights, we will provide any notice or remedies required by applicable law.",
        "We do not promise uninterrupted availability of third-party services or third-party content."
      ]
    },
    {
      id: "consumer-rights",
      title: "Consumer Rights",
      paragraphs: [
        "If you are a consumer, these Terms do not affect any mandatory rights or protections granted to you under the laws of your country of residence.",
        "Consumers in Ukraine retain applicable statutory rights relating to digital content and digital services, including rights concerning conformity, supply, updates, remedies, and termination as provided under Ukrainian law.",
        "Where applicable, consumers in the European Economic Area and the United Kingdom also retain their statutory rights relating to digital content and digital services, including applicable rights concerning conformity, updates, remedies, price reductions, contract termination, refunds, and withdrawal.",
        "Any legally applicable withdrawal rights and exceptions concerning the immediate supply of digital content or digital services are governed by applicable law and the disclosures and consents obtained during the relevant purchase process.",
        "Nothing in these Terms is intended to exclude, restrict, or waive any consumer right that cannot legally be excluded, restricted, or waived under applicable law."
      ]
    },
    {
      id: "disclaimers",
      title: "Disclaimers",
      paragraphs: [
        "To the maximum extent permitted by applicable law, the App and its catalog are provided on an as-available basis. We do not guarantee that the App, catalog information, downloads, links, or third-party modifications will always operate without interruptions, defects, errors, security issues, or compatibility problems.",
        "Third-party modifications and related content are provided by or associated with their respective creators or rights holders. We do not warrant that such content is accurate, complete, safe, free from defects, compatible with your device or Minecraft version, or suitable for your intended purpose.",
        "You are responsible for deciding whether to download, install, or use third-party content. We recommend checking the content description and requirements and backing up relevant game data before installing modifications.",
        "We make reasonable efforts to maintain and improve the App, but we cannot guarantee that all bugs, technical issues, inaccurate catalog entries, or interruptions will be identified or corrected immediately.",
        "The App is an independent third-party application. NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT. Minecraft and related names, brands, and assets belong to their respective rights holders.",
        "Nothing in these Terms excludes or limits any warranty, guarantee, or statutory protection that cannot legally be excluded or limited under applicable law."
      ]
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      paragraphs: [
        "To the maximum extent permitted by applicable law, the Developer shall not be liable for indirect, incidental, special, or consequential losses arising from your use of, or inability to use, the App or third-party content, including loss of data, game worlds, saved progress, profits, or business opportunities, where such exclusions are legally permitted.",
        "We are not responsible for interruptions, errors, data loss, device malfunctions, incompatibilities, or failures caused by circumstances outside our reasonable control, including internet connectivity problems, operating system changes, Minecraft updates, third-party modifications, or interruptions of third-party services.",
        "We are not responsible for the acts, omissions, content, products, services, or policies of third-party providers, advertisers, creators, or rights holders, subject to any liability that cannot be excluded under applicable law.",
        "Nothing in these Terms excludes or limits liability for fraud, intentional misconduct, gross negligence, death or personal injury where such exclusion is prohibited, or any other liability that cannot legally be excluded or limited.",
        "Where you are a consumer, all limitations of liability in these Terms apply only to the extent permitted by mandatory consumer protection laws in your jurisdiction."
      ]
    },
    {
      id: "suspension-and-termination",
      title: "Suspension and Termination",
      paragraphs: [
        "You may stop using the App at any time by uninstalling it from your device. Uninstalling the App does not cancel a subscription purchased through Google Play; subscription cancellation must be completed separately through Google Play.",
        "We may restrict or suspend access to the App or certain features if reasonably necessary to protect the App, comply with legal obligations, address security concerns, respond to rights-holder requests, or address serious violations of these Terms.",
        "Where reasonably practicable and legally required, we will provide notice of significant restrictions or termination.",
        "If access to paid subscription benefits is terminated by us for reasons not attributable to your actions, any applicable refund or other consumer remedies will be provided in accordance with applicable law.",
        "Termination does not affect rights or obligations that arose before termination, including mandatory consumer rights relating to paid digital content or services."
      ]
    },
    {
      id: "changes-to-these-terms",
      title: "Changes to These Terms",
      paragraphs: [
        "We may update these Terms from time to time to reflect changes in the App, its catalog, subscription offerings, business practices, third-party services, or applicable legal requirements.",
        "When we make material changes, we will provide reasonable notice through the App, its Google Play listing, or another appropriate communication method where practicable and required by law.",
        "The updated version will include a revised update date and will become effective on the date indicated in the revised Terms.",
        "Changes to these Terms will not retroactively remove rights associated with paid subscription periods or other completed transactions except where permitted by applicable law.",
        "Your continued use of the App after the updated Terms become effective constitutes acceptance of the revised Terms only to the extent permitted by applicable law. If you do not agree with the changes, you should stop using the App."
      ]
    },
    {
      id: "governing-law-and-disputes",
      title: "Governing Law and Disputes",
      paragraphs: [
        "These Terms are governed by the laws of Ukraine, without prejudice to mandatory consumer protection laws that apply in your country of residence.",
        "Any dispute arising from these Terms should, where possible, first be addressed by contacting us so that we can attempt to resolve the matter informally.",
        "If a dispute cannot be resolved informally, it may be brought before the competent courts in accordance with applicable law. Nothing in these Terms deprives consumers of the right to bring proceedings before courts that have jurisdiction under mandatory consumer protection laws."
      ]
    },
    {
      id: "contact-us",
      title: "Contact Us",
      paragraphs: [
        "If you have questions, concerns, or requests relating to these Terms, the App, catalog content, or a subscription, you can contact the Developer using the details below.",
        "Developer / Publishing Name: Beval Games.",
        "Developer Type: Individual developer.",
        "Country: Ukraine.",
        "Legal Name: Kovalenko Vasyl Mykhailovych.",
        "Contact Address: 30 Osypa Sorokhteia St., Apt. 111, Ivano-Frankivsk, 76014, Ukraine.",
        "Contact Telephone:",
        { text: "+380964528872", href: "tel:+380964528872" },
        "Contact Email:",
        { text: "bevalgames@gmail.com", href: "mailto:bevalgames@gmail.com" },
        "Privacy Policy:",
        { text: "https://vasa-koval.github.io/privacy.html?app=ultimate-mod-catalog-app", href: "https://vasa-koval.github.io/privacy.html?app=ultimate-mod-catalog-app" }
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
    privacy: TWO_COLOR_MAZE_PRIVACY_POLICY,
    terms: TWO_COLOR_MAZE_TERMS_OF_SERVICE
  },
  {
    id: "ultimate-mod-catalog-app",
    name: "Ultimate Mod Catalog for MCPE",
    description: "Diversify your game and create unique worlds!",
    image: "assets/images/for_ultimate_catalog_thumbnail.jpg",
    playUrl: "https://play.google.com/store/apps/details?id=com.bevalgames.ultimatemods",
    privacy: ULTIMATE_MOD_CATALOG_PRIVACY_POLICY,
    terms: ULTIMATE_MOD_CATALOG_TERMS_OF_SERVICE
  }
];

window.BEVAL_DEFAULTS = { privacy: DEFAULT_PRIVACY_POLICY, terms: DEFAULT_TERMS_OF_SERVICE };