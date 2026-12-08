import React from 'react';
import LegalPage from '../Legal/LegalPage';
import { CONTACT_INFO } from '../../utils/constants';

/** Privacy Policy page: the policy text, laid out by the shared LegalPage. */

/**
 * To fill in before publishing. Left empty, each one is hidden on the page.
 * Dates: US format, e.g. 'January 1, 2027' or '01/01/2027'.
 */
const EFFECTIVE_DATE = '';
const LAST_UPDATED = '';
const PRIVACY_EMAIL = CONTACT_INFO.SUPPORT_EMAIL; // replace with the verified privacy contact email
const WEBSITE = 'https://pappa.ai';
const COMPANY = ''; // legal company name
const ADDRESS = ''; // registered business address

const SECTIONS = [
  {
    id: 'introduction',
    title: 'Introduction',
    blocks: [
      { p: 'Pappa.ai is a school management platform that helps educational institutions manage academic activities, student information, school operations and communication through web and mobile applications.' },
      { p: 'We understand that schools handle information relating to students, parents, teachers, staff and other members of their communities. Protecting this information and handling it responsibly is important to us.' },
      { p: 'This Privacy Policy explains what information may be collected, how it is used, when it may be shared and the choices available to individuals whose information is handled through Pappa.ai.' },
      { p: 'By accessing or using Pappa.ai, you acknowledge this Privacy Policy. Where consent is required by applicable law, we will obtain it through the appropriate process.' },
    ],
  },
  {
    id: 'scope',
    title: 'Scope of This Policy',
    blocks: [
      { p: 'This Policy applies to information processed through:' },
      {
        list: [
          'The Pappa.ai website.',
          'The Pappa.ai web application.',
          'The Pappa.ai mobile applications.',
          'School-related services and features made available through the platform.',
        ],
      },
      { p: 'It applies to information relating to students, parents and guardians, teachers, administrators, staff and other authorized users.' },
      { p: 'This Policy should be read together with our Terms & Conditions and any applicable agreements between Pappa.ai and the educational institution.' },
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    blocks: [
      { p: "The information processed through Pappa.ai depends on the institution's use of the platform, the features enabled and the user's role." },
      { h3: '3.1 Account and Contact Information' },
      { p: 'This may include:' },
      {
        list: [
          'Name and contact details.',
          'Email address and mobile phone number.',
          'Account credentials and authentication information.',
          'User role and institution association.',
          'Profile information provided by the user or institution.',
        ],
      },
      { h3: '3.2 Student and Academic Information' },
      { p: 'When an institution uses Pappa.ai to manage its academic activities, the platform may process:' },
      {
        list: [
          'Student names and institutional identification details.',
          'Class, grade, section and academic year information.',
          'Attendance records.',
          'Class schedules and course-related information.',
          'Academic progress, grades and assessment records.',
          'Registration and enrollment information.',
        ],
      },
      { h3: '3.3 Parent and Guardian Information' },
      { p: "Depending on the institution's requirements, this may include:" },
      {
        list: [
          'Parent or guardian names and contact details.',
          'Relationships with students.',
          'Authorized pickup and guardian information.',
          'Relevant communication and notification preferences.',
        ],
      },
      { h3: '3.4 Staff and Operational Information' },
      { p: 'For school administration and operational purposes, the platform may process:' },
      {
        list: [
          'Teacher and staff profiles.',
          'Assigned roles and responsibilities.',
          'Leave and attendance records.',
          'Substitute and scheduling information.',
          'Timesheets and approval records.',
          'Task and volunteer-related information, where those features are enabled.',
        ],
      },
      { h3: '3.5 Fees and Payment Information' },
      { p: 'When institutions use the fees and payments functionality, information may include:' },
      {
        list: [
          'Fee structures and payment plans.',
          'Fee balances and payment status.',
          'Transaction references and payment records.',
          'Invoice and receipt information.',
        ],
      },
      { p: "Payments are handled through supported third-party payment gateway providers. **Pappa.ai does not store users' card or bank account details** as part of its payment functionality. Payment providers may separately process information under their own privacy policies and terms." },
      { h3: '3.6 Pickup and Student Safety Information' },
      { p: 'When an institution enables student pickup and gate management features, information may include:' },
      {
        list: [
          'Student check-in and check-out records.',
          'QR-based check-in or verification records.',
          'Authorized guardian details.',
          'Pickup requests and approval records.',
          'Pickup pass and verification information.',
          'Relevant arrival, departure and notification records.',
        ],
      },
      { p: "These records are used to support the institution's student arrival, departure and authorized handover processes." },
      { h3: '3.7 Technical and Usage Information' },
      { p: 'When users access Pappa.ai, certain technical information may be collected, depending on the application and services used. This may include:' },
      {
        list: [
          'IP address.',
          'Browser and device information.',
          'Operating system and application version.',
          'Access dates and times.',
          'Pages or features accessed.',
          'Session and diagnostic information.',
          'Platform activity and usage logs.',
        ],
      },
      { p: 'This information helps us operate, maintain, troubleshoot and improve the platform.' },
    ],
  },
  {
    id: 'how-we-collect-information',
    title: 'How We Collect Information',
    blocks: [
      { p: 'Information may be collected through:' },
      {
        list: [
          'Account registration and profile updates.',
          'Information entered or uploaded by authorized institutional users.',
          'School administration and academic activities carried out through Pappa.ai.',
          'Parent, guardian, teacher and staff interactions with the platform.',
          'Use of web and mobile application features.',
          'Technical logs and supported service integrations.',
        ],
      },
      { p: 'Schools and educational institutions may provide information about students, parents, teachers and staff as part of their use of Pappa.ai. Institutions are responsible for ensuring that they have the appropriate authority and permissions to provide such information.' },
    ],
  },
  {
    id: 'how-we-use-information',
    title: 'How We Use Information',
    blocks: [
      { p: 'We use information only for relevant and legitimate purposes connected with providing and supporting Pappa.ai.' },
      { p: 'These purposes may include:' },
      {
        list: [
          'Creating and managing user accounts.',
          'Providing access based on assigned roles and permissions.',
          'Supporting academic planning, class schedules and attendance.',
          'Managing student registration and enrollment information.',
          'Supporting fee management and payment tracking.',
          'Facilitating student arrival, departure and authorized pickup.',
          'Sending relevant school announcements and notifications.',
          'Supporting staff scheduling, leave and operational workflows.',
          'Providing institution and multi-campus management capabilities.',
          'Maintaining platform functionality and reliability.',
          'Troubleshooting technical issues and improving user experience.',
          'Protecting accounts and detecting suspicious or unauthorized activity.',
          'Responding to support requests and complying with applicable legal obligations.',
        ],
      },
      { p: 'We will not use personal information for purposes unrelated to the services without an appropriate legal basis or consent where required.' },
    ],
  },
  {
    id: 'access-roles-and-sharing',
    title: 'Access, Roles and Information Sharing',
    blocks: [
      { p: 'Pappa.ai supports role-based access so that information can be made available according to the permissions assigned within an institution.' },
      { p: "Depending on the institution's configuration:" },
      {
        list: [
          'Administrators may access relevant institutional and operational information.',
          'Teachers may access information required for their assigned academic responsibilities.',
          'Parents and guardians may access relevant information concerning their associated children.',
          'Staff and other authorized users may access information needed for their assigned responsibilities.',
        ],
      },
      { p: "For institutions operating multiple campuses, access may also depend on the user's assigned campus, responsibilities and permissions." },
      { p: 'We do not make all institutional or student information automatically available to every platform user. Access is intended to be limited according to configured permissions and legitimate operational requirements.' },
    ],
  },
  {
    id: 'when-we-share-information',
    title: 'When We Share Information',
    blocks: [
      { p: 'We may share or provide access to information in the following circumstances:' },
      { h3: '7.1 With Educational Institutions' },
      { p: 'Information provided by or managed for an institution may be accessible to its authorized administrators and other permitted users for legitimate school-related purposes.' },
      { h3: '7.2 With Service Providers' },
      { p: 'We may use third-party service providers to support platform hosting, maintenance, communications, payment processing, technical support, analytics or other operational requirements.' },
      { p: 'Such providers may process information on our behalf where necessary to provide their services and subject to applicable contractual and legal requirements.' },
      { h3: '7.3 For Legal and Regulatory Requirements' },
      { p: 'We may disclose information where required by applicable law, a valid legal request or a lawful order from a competent authority.' },
      { h3: '7.4 To Protect Rights and Security' },
      { p: 'Information may be used or disclosed where reasonably necessary to investigate suspected misuse, protect users, maintain platform security or address legal claims.' },
      { h3: '7.5 With Appropriate Permission' },
      { p: 'We may share information for another purpose where the individual or authorized institution has provided the required permission or where another lawful basis applies.' },
      { p: '**We do not sell personal information as a business activity.**' },
    ],
  },
  {
    id: 'childrens-and-student-information',
    title: "Children's and Student Information",
    blocks: [
      { p: 'Pappa.ai is designed to support educational institutions, including the management of student-related information.' },
      { p: 'Student information may be provided to and managed through the platform by an educational institution for legitimate educational and administrative purposes.' },
      { p: 'Students are not required to independently create accounts or provide information unless the relevant institution enables an appropriate process.' },
      { p: 'Schools and institutions are responsible for ensuring that the collection and sharing of student information, including information relating to children, is supported by the necessary authority, notices, permissions and consents under applicable law.' },
      { p: 'We expect all users and institutions to handle student information responsibly and only for authorized purposes.' },
      { p: 'If you believe that student information has been provided or used improperly, please contact the relevant institution or Pappa.ai through the contact details provided in this Policy.' },
    ],
  },
  {
    id: 'data-security',
    title: 'Data Security',
    blocks: [
      { p: 'We take reasonable technical and organizational measures intended to protect information handled through Pappa.ai against unauthorized access, disclosure, alteration, loss or misuse.' },
      { p: 'Depending on the services and configurations in use, these measures may include:' },
      {
        list: [
          'Role-based access controls.',
          'Authentication and account access safeguards.',
          'Audit and activity records.',
          'Administrative and operational controls.',
          'Technical monitoring and maintenance.',
        ],
      },
      { p: 'No method of electronic transmission or storage can be guaranteed to be completely secure. While we take reasonable steps to protect information, we cannot guarantee absolute security.' },
      { p: 'Users should keep their account credentials confidential and promptly report suspected unauthorized access.' },
    ],
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    blocks: [
      { p: 'We retain information for as long as reasonably necessary to:' },
      {
        list: [
          'Provide the platform and its services.',
          "Support the institution's operational requirements.",
          'Maintain relevant academic, administrative and transaction records.',
          'Resolve disputes and support requests.',
          'Meet applicable legal, regulatory and contractual obligations.',
        ],
      },
      { p: "Retention periods may vary depending on the type of information, the institution's requirements and applicable law." },
      { p: 'When information is no longer required, it will be handled in accordance with applicable retention and deletion procedures.' },
      { p: 'Requests relating to student or institutional records may need to be directed through the relevant educational institution.' },
    ],
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services and External Links',
    blocks: [
      { p: 'Pappa.ai may rely on third-party services to support certain platform functions, including payment processing, notifications, hosting and other technical services.' },
      { p: 'The handling of information by these providers is governed by their respective terms and privacy policies.' },
      { p: 'Our website or platform may also contain links to external websites. We are not responsible for the privacy practices, content or security of websites that we do not operate.' },
      { p: 'We encourage users to review the privacy policies of relevant third-party providers before using their services.' },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and Similar Technologies',
    blocks: [
      { p: 'Our website and supported applications may use cookies or similar technologies where applicable to:' },
      {
        list: [
          'Support essential website functionality.',
          'Maintain user sessions.',
          'Remember relevant preferences.',
          'Understand website performance and usage.',
          'Help improve the user experience.',
        ],
      },
      { p: 'Users may be able to manage certain cookie preferences through their browser settings or available consent controls. Disabling some cookies may affect website functionality.' },
      { p: 'Any analytics or tracking technologies used will be subject to applicable requirements and the relevant notices or consent mechanisms.' },
    ],
  },
  {
    id: 'application-permissions',
    title: 'Application Permissions',
    blocks: [
      { p: "Certain features of Pappa.ai may require access to device capabilities, depending on the application and the user's actions." },
      { p: 'Examples may include:' },
      {
        list: [
          '**Camera:** Where a user chooses to capture or upload an image, scan a QR code or use another supported camera-based feature.',
          '**Files and Photos:** Where a user chooses to upload, download or attach supported documents or images.',
          '**Notifications:** To deliver relevant school announcements, reminders and platform updates.',
          '**Microphone:** Only where a supported feature specifically requires audio recording or input and the user chooses to use it.',
        ],
      },
      { p: "Permissions are subject to the device's operating system settings. Users can manage available permissions through their device settings." },
    ],
  },
  {
    id: 'user-rights',
    title: 'User Rights and Privacy Requests',
    blocks: [
      { p: 'Depending on applicable law, individuals may have rights relating to their personal information, including the right to:' },
      {
        list: [
          'Request information about how their data is handled.',
          'Request access to relevant personal information.',
          'Request correction of inaccurate or incomplete information.',
          'Request deletion where legally permitted.',
          'Withdraw consent where processing is based on consent.',
          'Raise concerns about the handling of their information.',
        ],
      },
      { p: 'Where information is managed by an educational institution, the request may need to be submitted to that institution or its authorized representative.' },
      { p: 'We may need to verify the identity and authority of the person making a request before responding. Certain information may need to be retained where required by law or for legitimate institutional purposes.' },
    ],
  },
  {
    id: 'international-transfers',
    title: 'International Data Transfers',
    blocks: [
      { p: 'Depending on the infrastructure and service providers used, information may be processed or stored in locations outside the country where the user or institution is based.' },
      { p: 'Where applicable, such transfers will be handled in accordance with relevant legal requirements and appropriate safeguards.' },
      { p: 'For questions about the locations in which information is stored or processed, users may contact us using the details below.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    blocks: [
      { p: 'We may update this Privacy Policy from time to time to reflect changes in our services, platform features, operational practices or applicable legal requirements.' },
      { p: 'When changes are made, the updated Policy will be published on the Pappa.ai website with a revised “Last Updated” date.' },
      { p: 'Where required by applicable law, we will provide additional notice or obtain consent for material changes.' },
      { p: 'We encourage users and institutions to review this Policy periodically.' },
    ],
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    contact: {
      text: 'If you have questions, concerns or requests relating to this Privacy Policy or the handling of information through Pappa.ai, please contact:',
      heading: 'Pappa.ai Privacy Support',
      lines: [
        { label: 'Email', value: PRIVACY_EMAIL, href: `mailto:${PRIVACY_EMAIL}` },
        { label: 'Website', value: WEBSITE.replace(/^https?:\/\//, ''), href: WEBSITE },
        { label: 'Company', value: COMPANY },
        { label: 'Address', value: ADDRESS },
      ],
      note: 'For requests concerning student or institutional records, you may also contact the relevant educational institution.',
    },
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      pageId="privacy"
      title="Privacy"
      accent="Policy"
      intro="How Pappa.ai collects, uses and protects information across our website, platform and mobile applications."
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    />
  );
}
