import { loadSiteData } from '@/lib/load-data';
import { generatePageMetadata } from '@/lib/load-seo';

export const metadata = generatePageMetadata('terms-of-service');

export default function TermsOfServicePage() {
  const data = loadSiteData();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Agreement to Terms</h2>
            <p>
              By accessing and using the website and services of {data.companyInfo.companyName} ("we," "our," or "us"), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Use License</h2>
            <p>
              Permission is granted to temporarily access and use the materials on {data.companyInfo.companyName}'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
            <p className="mt-4">
              This license shall automatically terminate if you violate any of these restrictions and may be terminated by {data.companyInfo.companyName} at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Services</h2>
            <p>
              {data.companyInfo.companyName} provides commercial roofing services including but not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Commercial roof repairs and maintenance</li>
              <li>Metal roof restoration</li>
              <li>Spray foam roofing systems</li>
              <li>Membrane recovery systems</li>
              <li>Commercial TPO roofing</li>
              <li>Roof inspections and assessments</li>
            </ul>
            <p className="mt-4">
              All services are subject to written estimates and contracts. Service terms, pricing, and warranties will be detailed in individual service agreements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Disclaimer</h2>
            <p>
              The materials on {data.companyInfo.companyName}'s website are provided on an "as is" basis. {data.companyInfo.companyName} makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
            <p className="mt-4">
              Further, {data.companyInfo.companyName} does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitations</h2>
            <p>
              In no event shall {data.companyInfo.companyName} or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on {data.companyInfo.companyName}'s website, even if {data.companyInfo.companyName} or a {data.companyInfo.companyName} authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Accuracy of Materials</h2>
            <p>
              The materials appearing on {data.companyInfo.companyName}'s website could include technical, typographical, or photographic errors. {data.companyInfo.companyName} does not warrant that any of the materials on its website are accurate, complete, or current. {data.companyInfo.companyName} may make changes to the materials contained on its website at any time without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Links</h2>
            <p>
              {data.companyInfo.companyName} has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by {data.companyInfo.companyName} of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Modifications</h2>
            <p>
              {data.companyInfo.companyName} may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the State of South Carolina and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Payment Terms</h2>
            <p>
              Payment terms for services will be specified in individual service contracts. Generally:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Deposits may be required before work begins</li>
              <li>Final payment is due upon completion of work</li>
              <li>Late payments may incur additional fees</li>
              <li>All prices are subject to change without notice until a contract is signed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Warranties</h2>
            <p>
              Warranties for work performed will be detailed in individual service contracts. {data.companyInfo.companyName} provides warranties on workmanship as specified in each contract. Manufacturer warranties apply to materials used, subject to the terms and conditions of the manufacturer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Information</h2>
            <p>If you have any questions about these Terms of Service, please contact us:</p>
            <div className="mt-4 space-y-2">
              <p><strong>Email:</strong> <a href={`mailto:${data.companyInfo.companyEmail}`} className="text-[#46EA00] hover:underline">{data.companyInfo.companyEmail}</a></p>
              <p><strong>Phone:</strong> <a href={`tel:${data.companyInfo.companyPhone}`} className="text-[#46EA00] hover:underline">{data.companyInfo.companyPhone}</a></p>
              <p><strong>Address:</strong> {data.companyInfo.companyAddress}</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}



