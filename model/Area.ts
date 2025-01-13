import { Model } from "@nozbe/watermelondb";
import { text } from "@nozbe/watermelondb/decorators";

export default class Area extends Model {
  static table = "areas";
  @text("area_name") areaName;
  @text("uuid") uuid;
}
