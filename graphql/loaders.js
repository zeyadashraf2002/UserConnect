import DataLoader from "dataloader";
import { Company, User } from "./models/index.js";
import mongoose from "mongoose";

export const companyLoader  = new DataLoader(async (keys) => {
  const ids = keys.map((k) => k.id);

  const validIds = ids.filter((id) => mongoose.Types.ObjectId.isValid(id));

  const projection = keys.reduce((proj, item) => {
    if (item.selectionsField && typeof item.selectionsField === "object") {
      for (const field in item.selectionsField) {
        proj[field] = 1;
      }
    }
    return proj;
  }, {});

  let query = Company.find({ _id: { $in: validIds.length ? validIds : ids } });
  if (Object.keys(projection).length > 0) {
    query = query.select(projection);
  }

  const results = await query.exec();

  return ids.map((id) => results.find((doc) => doc._id.toString() === id?.toString()) || null);
});

export const usersByCompanyLoader  = new DataLoader(async (ids) => {
  const valid = ids.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const users = await User.find({ companyId: { $in: valid.length ? valid : ids } });

  return ids.map((id) =>
    users.filter((user) => user.companyId && user.companyId.toString() === id.toString())
  );
});
