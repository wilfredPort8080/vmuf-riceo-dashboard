import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Dashboard from "./pages/Dashboard";
import StrategicPlan from "./pages/StrategicPlan";
import ToasterNotification from "./ui/ToasterNotification";
import Monitoring from "./pages/Monitioring";
import Research from "./pages/Research";

const queryClient = new QueryClient({
  defaultOptions: {
    // Time in ms before data is considered stale
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

const router = createBrowserRouter([
  {
    element: <AppLayout />,

    children: [
      {
        index: true,
        element: <Navigate replace to="dashboard" />,
      },
      { path: "dashboard", element: <Dashboard /> },
      { path: "strategic-plan", element: <StrategicPlan /> },
      { path: "monitoring", element: <Monitoring /> },
      { path: "research", element: <Research /> },
    ],
  },
]);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <RouterProvider router={router} />
      <ToasterNotification />
    </QueryClientProvider>
  );
};

export default App;
