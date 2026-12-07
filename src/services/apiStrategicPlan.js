import { PAGE_SIZE } from "../utils/constant";
import supabase from "./supabase";

const apiFetchStrategicPlan = async ({ pagination, filter, sortBy }) => {
  let query = supabase.from("strategic-plan").select("*", { count: "exact" });

  // Academic Year Filter
  if (filter) query = query.eq(filter.field, filter.value);
  console.log(filter);
  // KRA Filter
  if (sortBy) query = query.eq(sortBy.field, sortBy.value);
  console.log(sortBy);
  if (pagination) {
    const from = (pagination - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error(error);
    throw new Error("Could not load strategic plan");
  }
  return { data, count };
};

const apiCreateUpdateStrategicPlan = async (dataRecieved, id) => {
  let query = supabase.from("strategic-plan");

  if (!id) query = query.insert([{ ...dataRecieved }]);

  if (id) query = query.update({ ...dataRecieved }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error.message);
    throw new Error("Error to update/create a new plan");
  }

  return data;
};

const apiDeleteStrategicPlan = async (id) => {
  const { error } = await supabase.from("strategic-plan").delete().eq("id", id);

  if (error) throw new Error("Error to delete data");
};

export {
  apiFetchStrategicPlan,
  apiCreateUpdateStrategicPlan,
  apiDeleteStrategicPlan,
};
