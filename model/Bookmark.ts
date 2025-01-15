import { Model } from "@nozbe/watermelondb";
import { text, field, json } from "@nozbe/watermelondb/decorators";

export default class Bookmark extends Model {
  static table = "bookmarks";
  @text("area_name") areaName;
  @text("uuid") uuid;
  @field("is_leaf") isLeaf;
  /** Array of strings */
  @json("path_tokens", raw => {
    return Array.isArray(raw) ? raw.map(String) : []
  }) pathTokens;
}
