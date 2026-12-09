import supabase from "./supabase";

const apiFetchDashboard = async () => {
  const { data, error } = await supabase.from("strategic-plan").select("*");

  if (error) throw new Error("Failed to get all data from dashboard");

  return data;
};

export { apiFetchDashboard };
