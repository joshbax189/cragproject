import { Model } from "@nozbe/watermelondb";
import { text } from "@nozbe/watermelondb/decorators";

export default class Bookmark extends Model {
  static table = "bookmarks";
  @text("area_name") areaName;
  @text("uuid") uuid;
}
