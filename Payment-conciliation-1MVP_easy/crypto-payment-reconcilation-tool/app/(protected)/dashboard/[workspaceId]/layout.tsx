import React from 'react'

export default function WorkspaceLayout({
  children,
  audits,
  invoices,
  notifications,
  payments,
  reconciliation,
  reports,
  transactions,
  user,
  wallet,
  workspace,
}: {
  children: React.ReactNode;
  audits: React.ReactNode;
  invoices: React.ReactNode;
  notifications: React.ReactNode;
  payments: React.ReactNode;
  reconciliation: React.ReactNode;
  reports: React.ReactNode;
  transactions: React.ReactNode;
  user: React.ReactNode;
  wallet: React.ReactNode;
  workspace: React.ReactNode;
}) {
  return (
    <div>
      {children}
      {audits}
      {invoices}
      {notifications}
      {payments}
      {reconciliation}
      {reports}
      {transactions}
      {user}
      {wallet}
      {workspace}
    </div>
  );
}
