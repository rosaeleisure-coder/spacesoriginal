import { getServerSession } from 'next-auth';
import { authOptions } from '../../api/auth/[...nextauth]/route';
import db from '@/lib/db/database';
import DashboardCharts from '@/components/admin/dashboard-charts';


export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  const portfolioCount = (db.prepare('SELECT COUNT(*) as count FROM portfolios').get() as { count: number }).count;
  const inquiryCount = (db.prepare('SELECT COUNT(*) as count FROM inquiries WHERE status = ?').get('pending') as { count: number }).count;
  const blogCount = (db.prepare('SELECT COUNT(*) as count FROM blogs WHERE published = 1').get() as { count: number }).count;
  const reviewCount = (db.prepare('SELECT COUNT(*) as count FROM reviews WHERE published = 1').get() as { count: number }).count;

  const recentInquiries = db.prepare('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5').all();

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-gray-900 mb-8">
        Welcome back, {session?.user?.name}!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Portfolios</p>
              <p className="text-3xl font-bold text-gray-900">{portfolioCount}</p>
            </div>
            <div className="w-12 h-12 bg-[#a89080]/10 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-[#a89080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Inquiries</p>
              <p className="text-3xl font-bold text-gray-900">{inquiryCount}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Published Blogs</p>
              <p className="text-3xl font-bold text-gray-900">{blogCount}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Reviews</p>
              <p className="text-3xl font-bold text-gray-900">{reviewCount}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <DashboardCharts
        inquiryStats={{
          pending: inquiryCount,
          completed: (db.prepare('SELECT COUNT(*) as count FROM inquiries WHERE status = ?').get('completed') as { count: number }).count,
          total: inquiryCount + ((db.prepare('SELECT COUNT(*) as count FROM inquiries WHERE status = ?').get('completed') as { count: number }).count)
        }}
        contentStats={{
          portfolios: portfolioCount,
          blogs: blogCount,
          reviews: reviewCount
        }}
        stageStats={
          (db.prepare('SELECT stage, COUNT(*) as count FROM inquiries GROUP BY stage').all() as { stage: string; count: number }[])
            .reduce((acc, curr) => ({ ...acc, [curr.stage]: curr.count }), {})
        }
        sourceStats={
          (db.prepare('SELECT source, COUNT(*) as count FROM inquiries GROUP BY source').all() as { source: string; count: number }[])
            .map(item => ({ name: item.source || 'Unknown', value: item.count }))
        }
      />


      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Inquiries</h2>
        <div className="space-y-4">
          {recentInquiries.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No inquiries yet</p>
          ) : (
            recentInquiries.map((inquiry: any) => (
              <div key={inquiry.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{inquiry.name}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${inquiry.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      inquiry.status === 'completed' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                      {inquiry.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{inquiry.email}</p>
                  <p className="text-sm text-gray-700 line-clamp-2">{inquiry.message}</p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                  {new Date(inquiry.created_at).toLocaleDateString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
