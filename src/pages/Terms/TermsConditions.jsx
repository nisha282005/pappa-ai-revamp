import React from 'react';
import LegalPage from '../Legal/LegalPage';
import { CONTACT_INFO } from '../../utils/constants';

/** Terms & Conditions page: the terms text, laid out by the shared LegalPage. */

/**
 * To fill in before publishing.
 * - Dates (US format, e.g. 'January 1, 2027' or '01/01/2027'): left empty, they are hidden.
 * - COMPANY and JURISDICTION also appear inside the terms (sections 1, 11, 16 and 19). Until they
 *   are set, those sentences show a visible [placeholder] so incomplete terms are not missed.
 * - In the contact block, an empty Operated by / Registered Address line is hidden.
 */
const EFFECTIVE_DATE = '';
const LAST_UPDATED = '';
const COMPANY = ''; // legal company name
const JURISDICTION = ''; // governing law / courts, e.g. 'India' or 'the State of ...'
const SUPPORT_EMAIL = CONTACT_INFO.SUPPORT_EMAIL; // replace with the verified support email
const WEBSITE = 'https://pappa.ai';
const ADDRESS = ''; // registered business address

const company = COMPANY || '[Legal Company Name]';
const jurisdiction = JURISDICTION || '[Applicable Jurisdiction]';

const SECTIONS = [
  {
    id: 'introduction-and-acceptance',
    title: 'Introduction and Acceptance',
    blocks: [
      { p: 'These Terms and Conditions govern your access to and use of Pappa.ai, including its website, web application, mobile applications and related services (collectively, the "Services").' },
      { p: 'Pappa.ai is a school management platform that supports educational institutions in managing academic activities, student information, school communication, fees, student arrival and pickup processes, staff operations and other institutional activities.' },
      { p: `These Terms form an agreement between you and **${company}**, the operator of Pappa.ai ("Pappa.ai", "we", "us" or "our").` },
      { p: 'By accessing or using the Services, you agree to comply with these Terms and our Privacy Policy, together with any additional terms or institutional agreements applicable to your use of the Services.' },
      { p: 'If you do not agree to these Terms, you must not access or use the Services.' },
    ],
  },
  {
    id: 'definitions',
    title: 'Definitions',
    blocks: [
      { p: 'For the purposes of these Terms:' },
      {
        list: [
          '**Platform:** Refers to the Pappa.ai website, web application, mobile applications and associated services.',
          '**Institution:** Refers to a school or educational organization using Pappa.ai.',
          '**User:** Refers to an individual authorized to access the Platform, including parents, guardians, teachers, administrators, staff and other permitted users.',
          "**Administrator:** Refers to an authorized institutional user responsible for managing the institution's configuration, users, permissions and operational information.",
          '**Student:** Refers to a learner whose information is managed through the Platform by an Institution.',
          '**Services:** Refers to the features and functionality made available through Pappa.ai.',
          '**User Content:** Refers to information, documents, images, messages and other materials submitted, uploaded or entered by Users or Institutions through the Platform.',
        ],
      },
    ],
  },
  {
    id: 'account-registration-and-security',
    title: 'Account Registration and Security',
    blocks: [
      { p: 'Certain Services require an account.' },
      { p: 'When registering for or accessing an account, you agree to:' },
      {
        list: [
          'Provide accurate, complete and current information.',
          'Keep your account information updated.',
          'Maintain the confidentiality of your login credentials.',
          'Use only accounts and access permissions assigned to you.',
          'Notify the relevant Institution or Pappa.ai promptly if you suspect unauthorized access to your account.',
          'Avoid sharing your login credentials with other individuals.',
        ],
      },
      { p: 'You are responsible for activities carried out through your account, except where such activities result from circumstances for which you are not legally responsible.' },
      { p: 'Pappa.ai may restrict, suspend or require verification of an account where there is a reasonable concern about unauthorized access, misuse or a violation of these Terms.' },
    ],
  },
  {
    id: 'institutional-accounts',
    title: 'Institutional Accounts and Responsibilities',
    blocks: [
      { p: 'Institutions using Pappa.ai are responsible for managing their organizational accounts and ensuring that the Platform is used appropriately.' },
      { p: 'Each Institution is responsible for:' },
      {
        list: [
          'Providing accurate institutional and academic information.',
          'Managing authorized administrators and other institutional users.',
          'Assigning appropriate roles and access permissions.',
          'Ensuring that users access only information relevant to their responsibilities.',
          'Reviewing and maintaining student, parent, guardian and staff records.',
          'Obtaining the necessary authority, permissions and consents before providing personal or student information to the Platform.',
          'Ensuring that its use of Pappa.ai complies with applicable laws and institutional policies.',
          'Communicating relevant procedures and responsibilities to its Users.',
        ],
      },
      { p: 'Institutions are responsible for the actions of their authorized users within the scope of their institutional access and responsibilities.' },
    ],
  },
  {
    id: 'user-responsibilities',
    title: 'User Responsibilities',
    blocks: [
      { p: 'All Users agree to use Pappa.ai responsibly and only for authorized purposes.' },
      { p: 'You agree to:' },
      {
        list: [
          'Comply with applicable laws and regulations.',
          'Provide accurate information when using the Platform.',
          'Respect the privacy and rights of other individuals.',
          'Use the Services only for legitimate educational, administrative or institution-related purposes.',
          "Follow the relevant Institution's policies and instructions.",
          'Avoid accessing information or functionality beyond your assigned permissions.',
          'Report suspected misuse, security concerns or inaccurate information through the appropriate channels.',
        ],
      },
      { p: 'You must not:' },
      {
        list: [
          'Use the Platform for unlawful, fraudulent or misleading purposes.',
          "Access, attempt to access or disclose another user's account or information without authorization.",
          'Upload harmful, malicious, defamatory or unlawful content.',
          'Infringe the intellectual property or privacy rights of others.',
          'Send spam or unauthorized bulk communications.',
          'Interfere with, disrupt or damage the Platform or its infrastructure.',
          'Introduce viruses, malware, spyware or other harmful code.',
          'Reverse engineer, copy, modify or attempt to extract the source code of the Platform, except where permitted by applicable law.',
          'Circumvent authentication, security controls or access restrictions.',
          'Use automated methods to collect or extract information from the Platform without prior authorization.',
        ],
      },
    ],
  },
  {
    id: 'student-information',
    title: "Student Information and Children's Privacy",
    blocks: [
      { p: 'Pappa.ai enables Institutions to manage student-related information for legitimate educational and administrative purposes.' },
      { p: 'Institutions are responsible for ensuring that they have the appropriate authority, permissions and consents required to provide and manage student information through the Platform.' },
      { p: 'Users must:' },
      {
        list: [
          'Access student information only where authorized.',
          'Use student information only for legitimate school-related purposes.',
          'Avoid sharing student records or personal information with unauthorized individuals.',
          'Follow applicable institutional procedures for handling student information.',
        ],
      },
      { p: 'Users must not use Pappa.ai to collect, disclose or misuse student information for unrelated or unauthorized purposes.' },
      { p: 'Where children use any part of the Services, their access must be managed in accordance with the applicable institutional arrangements and relevant legal requirements.' },
      { p: 'Further information about how personal and student information is handled is provided in the Pappa.ai Privacy Policy.' },
    ],
  },
  {
    id: 'platform-features',
    title: 'Platform Features and Service Usage',
    blocks: [
      { p: "Pappa.ai provides features that may include the following, depending on the Institution's subscription, configuration and enabled modules:" },
      { h3: '7.1 Academic Management' },
      { p: 'The Platform may support academic year management, class schedules, course planning, teacher and room allocation, attendance and academic records.' },
      { p: 'Institutions are responsible for reviewing academic information and ensuring that schedules, assignments and records are accurate before relying on them.' },
      { h3: '7.2 Fees and Payments' },
      { p: 'The Platform may support fee structures, payment plans, payment tracking, reminders, invoices and receipts.' },
      { p: 'Where online payments are enabled, transactions may be processed through third-party payment gateway providers.' },
      { p: "Users must follow the applicable payment instructions and terms of the relevant payment provider. **Pappa.ai does not store users' card or bank account details** as part of its payment functionality." },
      { p: "Payment processing, transaction authorization, refunds and settlement may be subject to the payment provider's terms and the Institution's applicable policies." },
      { h3: '7.3 Student Arrival, Attendance and Pickup' },
      { p: 'The Platform may provide features such as student check-in and check-out, QR-based verification, authorized guardian management, pickup requests, approval workflows and related notifications.' },
      { p: "These features are intended to support institutional processes. They do not replace the Institution's responsibility for physical supervision, identity verification, safeguarding procedures or decisions relating to student release." },
      { p: 'Institutions and authorized personnel remain responsible for ensuring that students are released only in accordance with their applicable policies and procedures.' },
      { p: 'Pappa.ai does not guarantee that every arrival, departure or pickup event will be detected, verified or communicated without error or delay.' },
      { h3: '7.4 School Communication' },
      { p: 'The Platform may allow Institutions and authorized Users to send announcements, notifications, messages and school-related updates.' },
      { p: 'Users are responsible for ensuring that communications are accurate, appropriate and directed to the intended recipients.' },
      { p: 'Pappa.ai does not guarantee that every notification or message will be delivered, received or read at a particular time, as delivery may depend on device settings, network availability and third-party services.' },
      { h3: '7.5 People and School Operations' },
      { p: 'The Platform may support staff records, leave management, substitute arrangements, timesheets, task management and volunteer-related workflows.' },
      { p: 'Institutions are responsible for reviewing and approving relevant records and decisions made through these features.' },
      { h3: '7.6 Institution and Multi-Campus Management' },
      { p: 'The Platform may support multiple campuses, academic structures, institutional roles and permission management.' },
      { p: 'Institutions are responsible for configuring these features appropriately and ensuring that access is assigned to authorized individuals.' },
      { p: 'Pappa.ai may update, improve or modify available features from time to time.' },
    ],
  },
  {
    id: 'user-content',
    title: 'User Content and Information Accuracy',
    blocks: [
      { p: 'Users and Institutions may submit, upload or manage information through Pappa.ai.' },
      { p: 'You represent that:' },
      {
        list: [
          'You have the necessary rights and authority to provide the information or content.',
          'The information you submit is accurate to the best of your knowledge.',
          "Your submission does not violate another person's rights or applicable laws.",
          'You will not upload unlawful, misleading or harmful material.',
        ],
      },
      { p: 'Institutions and authorized Users are responsible for reviewing the accuracy and appropriateness of information entered into the Platform.' },
      { p: 'Pappa.ai is not responsible for decisions made by an Institution based on information that was incorrectly entered, outdated or not appropriately reviewed by the responsible Users.' },
      { p: 'You grant Pappa.ai permission to host, process, transmit and display submitted content only as reasonably necessary to provide, maintain and support the Services, subject to the Privacy Policy and applicable agreements.' },
    ],
  },
  {
    id: 'privacy-and-data-protection',
    title: 'Privacy and Data Protection',
    blocks: [
      { p: 'Your use of Pappa.ai is also governed by our Privacy Policy, which explains how information may be collected, used, stored and shared.' },
      { p: 'Institutions and Users must handle personal information, including student and guardian information, in accordance with applicable privacy and data protection requirements.' },
      { p: 'Pappa.ai may use third-party service providers to support hosting, communications, payment processing, maintenance and other operational requirements.' },
      { p: 'We take reasonable measures intended to protect information handled through the Platform. However, no electronic system or method of transmission can be guaranteed to be completely secure.' },
      { p: 'Users must promptly report suspected unauthorized access or security incidents through the appropriate support channel.' },
    ],
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services',
    blocks: [
      { p: 'Certain features of Pappa.ai may depend on third-party services, including payment gateways, hosting providers, notification services, analytics tools, app distribution platforms and other integrations.' },
      { p: 'Your use of those services may be subject to separate terms and privacy policies issued by the relevant providers.' },
      { p: 'Pappa.ai is not responsible for the independent operation, availability or policies of third-party services, except to the extent required by applicable law or an applicable agreement.' },
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property Rights',
    blocks: [
      { p: `Pappa.ai and its associated software, design, branding, logos, interfaces, documentation, content and other materials are owned by or licensed to **${company}**, unless otherwise stated.` },
      { p: 'You may use the Platform only for its intended purposes and in accordance with these Terms.' },
      { p: 'You must not reproduce, distribute, modify, sell, lease, sublicense or commercially exploit any part of the Platform without prior written permission, except where permitted by applicable law.' },
      { p: 'Information and content submitted by Institutions and Users remain subject to their respective ownership rights. Nothing in these Terms transfers ownership of such content to Pappa.ai.' },
    ],
  },
  {
    id: 'service-availability',
    title: 'Service Availability, Maintenance and Updates',
    blocks: [
      { p: 'We aim to maintain and improve the availability and functionality of Pappa.ai. However, we do not guarantee that the Services will always be available, uninterrupted, error-free or compatible with every device or system.' },
      { p: 'The Services may occasionally be unavailable or restricted due to:' },
      {
        list: [
          'Scheduled maintenance or system updates.',
          'Technical issues or unexpected interruptions.',
          'Network or internet connectivity problems.',
          'Third-party service interruptions.',
          'Security incidents or circumstances beyond our reasonable control.',
        ],
      },
      { p: 'We may introduce updates, improvements, modifications or new features as part of the ongoing development of Pappa.ai.' },
      { p: 'Where reasonably necessary, we may modify, suspend or discontinue certain features. Where required by an applicable agreement or law, we will provide appropriate notice.' },
    ],
  },
  {
    id: 'fees-and-subscription',
    title: 'Fees and Subscription Terms',
    blocks: [
      { p: 'Certain Pappa.ai Services may be offered under paid subscription or other commercial arrangements.' },
      { p: 'Where applicable, the pricing, subscription duration, payment schedule, renewal terms, applicable taxes and cancellation conditions will be communicated through the relevant commercial agreement, proposal, invoice or subscription terms.' },
      { p: 'Institutions are responsible for paying applicable charges in accordance with their agreed arrangements.' },
      { p: 'Any refund, cancellation or payment dispute will be handled according to the applicable commercial agreement and relevant payment provider terms.' },
    ],
  },
  {
    id: 'suspension-and-termination',
    title: 'Suspension and Termination',
    blocks: [
      { p: 'We may restrict, suspend or terminate access to the Services, in whole or in part, where:' },
      {
        list: [
          'These Terms have been materially violated.',
          'An account is being used for unauthorized or unlawful purposes.',
          'There is a reasonable concern about security, fraud or misuse.',
          "An Institution's access or agreement has expired or been terminated.",
          'We are required to do so by applicable law or a competent authority.',
        ],
      },
      { p: 'Where reasonably practicable and legally permitted, we will provide notice of a suspension or termination and an opportunity to address the relevant issue.' },
      { p: 'Institutions may request termination of their use of Pappa.ai in accordance with their applicable agreement.' },
      { p: 'Termination of access does not automatically mean that all associated information will be immediately deleted. Data retention and deletion will be handled in accordance with the Privacy Policy, applicable agreements and legal requirements.' },
    ],
  },
  {
    id: 'disclaimer-of-warranties',
    title: 'Disclaimer of Warranties',
    blocks: [
      { p: 'Pappa.ai is provided on an "as available" basis, subject to applicable law and any express commitments made in a separate written agreement.' },
      { p: 'To the extent permitted by law, we do not warrant that:' },
      {
        list: [
          'The Services will always be uninterrupted or error-free.',
          'All information entered or displayed through the Platform will be accurate or complete.',
          'Notifications will always be delivered immediately.',
          'Every QR-based check-in, check-out or pickup verification will be successful.',
          "The Platform will meet every Institution's specific operational requirements.",
        ],
      },
      { p: 'Institutions remain responsible for their academic, administrative, financial, safeguarding and student supervision decisions.' },
    ],
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    blocks: [
      { p: `To the maximum extent permitted by applicable law, Pappa.ai and **${company}** will not be liable for indirect, incidental, special or consequential losses arising from the use of or inability to use the Services.` },
      { p: 'This may include loss of profits, business interruption, loss of data or other indirect losses, subject to applicable law.' },
      { p: 'Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by law.' },
      { p: 'Any further limitation of liability, including applicable financial limits, must be set out in the relevant commercial agreement and reviewed under the governing law.' },
    ],
  },
  {
    id: 'indemnification',
    title: 'Indemnification',
    blocks: [
      { p: 'To the extent permitted by applicable law, Institutions and Users agree to be responsible for losses, claims or expenses arising directly from their unlawful use of the Platform, material breach of these Terms, infringement of third-party rights or unauthorized submission or disclosure of information.' },
      { p: "This provision does not apply to the extent that the relevant loss results from Pappa.ai's own breach, negligence or other conduct for which liability cannot lawfully be excluded." },
    ],
  },
  {
    id: 'changes-to-these-terms',
    title: 'Changes to These Terms',
    blocks: [
      { p: 'We may revise these Terms from time to time to reflect changes in the Services, business operations, legal requirements or other relevant circumstances.' },
      { p: 'Where changes are material, we will take reasonable steps to notify Users or Institutions through the website, application, email or other appropriate communication channels.' },
      { p: 'The revised Terms will include an updated "Last Updated" date and will take effect from the date specified in the notice.' },
      { p: 'Where required by law, we will obtain appropriate consent to material changes.' },
      { p: 'Continued use of the Services after the revised Terms become effective constitutes acceptance of the updated Terms, to the extent permitted by applicable law.' },
      { p: 'Disputes arising before the effective date of a change will generally be governed by the version of the Terms applicable when the relevant events occurred, subject to applicable law.' },
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing Law and Dispute Resolution',
    blocks: [
      { p: `These Terms will be governed by the laws of **${jurisdiction}**, without regard to conflict-of-law principles, subject to mandatory legal requirements.` },
      { p: `Any dispute arising out of or relating to these Terms or the Services will be addressed through the dispute resolution process specified in the applicable commercial agreement or, where no such process applies, through the competent courts of **${jurisdiction}**.` },
      { p: 'Nothing in this section limits any rights that cannot lawfully be excluded under applicable law.' },
    ],
  },
  {
    id: 'general-provisions',
    title: 'General Provisions',
    blocks: [
      { p: 'These Terms, together with the Privacy Policy and any applicable written agreements, constitute the agreement governing your use of Pappa.ai.' },
      { p: 'If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue to apply to the extent permitted by law.' },
      { p: 'A failure or delay in enforcing any provision does not constitute a waiver of that provision or any other rights.' },
      { p: 'Users may not transfer their rights or obligations under these Terms without our prior written consent.' },
      { p: 'Pappa.ai may transfer or assign its rights and obligations as part of a lawful business restructuring, merger, acquisition or transfer of the relevant Services, subject to applicable law and contractual obligations.' },
      { p: 'These Terms do not create an employment, partnership, agency or joint venture relationship between Pappa.ai and any User or Institution.' },
    ],
  },
  {
    id: 'contact-information',
    title: 'Contact Information',
    contact: {
      text: 'For questions, concerns or support relating to these Terms and Conditions, please contact:',
      heading: 'Pappa.ai',
      lines: [
        { label: 'Operated by', value: COMPANY },
        { label: 'Email', value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
        { label: 'Website', value: WEBSITE.replace(/^https?:\/\//, ''), href: WEBSITE },
        { label: 'Registered Address', value: ADDRESS },
      ],
    },
  },
];

export default function TermsConditions() {
  return (
    <LegalPage
      pageId="terms"
      title="Terms &"
      accent="Conditions"
      intro="The terms that apply when you access or use the Pappa.ai website, platform and mobile applications."
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    />
  );
}
