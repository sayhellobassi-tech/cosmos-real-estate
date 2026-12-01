# Cosmos content dashboard — 1 December 2026

Content editor: https://cosmos-real-estate-content.sanity.studio/
Website: https://cosmos-real-estate-demo.vercel.app/
Private enquiries: https://cosmos-real-estate-demo.vercel.app/admin/
Sanity project: 4b29j4pd, production dataset.

The six published listings and existing contact settings were copied from the current public database, preserving the owner's Casa del Sol price, specifications and uploaded image. Public listing and settings reads now use Sanity. If Sanity cannot be reached, the previous public source is retained as a fallback; that copy can be older than the newest published content.

Edit an existing property or create one, enter a lowercase hyphenated unique slug, name and nonnegative USD price, and publish. Use Website images to upload photos; newly uploaded photos take priority over Existing image URLs. To remove an old photo, remove its entry in Existing image URLs. Preserve Existing enquiry reference for imported listings. Leave that reference blank on new listings. New-listing enquiries are saved as general enquiries with the property name/reference included in the message, preserving the private backend's foreign-key requirements. Unpublish a listing to remove it from the public catalogue.

Use the existing Website settings document for public email, WhatsApp, colours and optional English homepage wording/image. Other languages retain their existing translations. A complete set of valid published settings is required for Sanity reads; removing that document causes fallback to the previous source. Publishing an empty property catalogue shows the normal no-listings state.

The old private admin now opens Enquiries by default. Its Properties and Website settings sections link to Sanity. Private customer information, email notifications, authentication and existing enquiry records remain in the existing backend. These were not copied into the public Sanity dataset.

Sanity access currently uses the GitHub-backed account sayhellobassi@gmail.com. The requested mngmntstd@gmail.com sign-in still needs a project invitation; existing private enquiry credentials are unchanged.

Verified: JavaScript syntax and build pass; six published CMS listings load; live homepage and listing route show edited price/specifications; Spain filtering yields one property; Casa del Sol detail route works; no site JavaScript errors were observed during browser review. An enquiry was not sent, and email delivery was not retested.

Content migration commit: dfe1cc45735da15914cfdee9cecc569e46e55669.
Production deployment: dpl_AJc2j2JqgQ8igSaUEfejKHh2FNxh.
Prior production deployment for rollback: dpl_EUaBa43D4sKV4JhC13gg9xGTYgo4.
