import { WorkspacesUI } from "./workspaces-ui";
import type { Metadata } from "next" ;

export const metadata: Metadata = {
  title: "Your Workspaces | Paylume",
  description:
    "Manage all your workspaces in one place. Create, organize, and control your business environments, monitor workspace activity, and manage your teams efficiently.",
};

export default function page() {
  return (
    <>
     <WorkspacesUI />
    </>
  )
}
