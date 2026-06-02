import { accountData, recentTransactions, weeklySpendingData } from '@/lib/mockData';
import BalanceCard from '@/components/dashboard/BalanceCard';
import QuickActions from '@/components/dashboard/QuickActions';
import RecentActivity from '@/components/dashboard/RecentActivity';
import MiniChart from '@/components/dashboard/MiniChart';
import PageHeader from '@/components/shared/PageHeader';

const savingsData = [
  { amount: 800 }, { amount: 1200 }, { amount: 900 }, { amount: 1500 }, { amount: 1800 }, { amount: 2200 }
];

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Good morning, Victor"
        subtitle="Here's your financial overview for today"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Balance */}
        <div className="lg:col-span-2">
          <BalanceCard account={accountData} />
        </div>

        {/* Quick Actions */}
        <QuickActions />
      </div>

      {/* Mini Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <MiniChart
          data={weeklySpendingData}
          title="Weekly Spending"
          value="$1,677"
          change="-12%"
          positive={false}
        />
        <MiniChart
          data={savingsData.map((d, i) => ({ amount: d.amount }))}
          title="Monthly Savings"
          value="$4,129"
          change="+33%"
          positive={true}
        />
        <MiniChart
          data={[{ amount: 3 }, { amount: 5 }, { amount: 2 }, { amount: 8 }, { amount: 4 }, { amount: 6 }]}
          title="Pending"
          value="$3,520"
          change="3 items"
          positive={true}
        />
      </div>

      {/* Recent Activity */}
      <div className="mt-6">
        <RecentActivity transactions={recentTransactions} />
      </div>
    </div>
  );
}