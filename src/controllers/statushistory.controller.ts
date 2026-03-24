import { Request, RequestHandler, Response } from "express";
import { StatusHistory } from "../models/statusHistory.model";

class StatusHistoryController {
  getAll: RequestHandler = async (req: Request, res: Response) => {
    try {
      const issueId = Number(req.params.issueId);

      // ✅ validate first
      if (isNaN(issueId)) {
        return res.status(400).json({ message: "Invalid issue id" });
      }

      const history = await StatusHistory.findAll({
        where: { issue_id: issueId },
        order: [["changed_at", "ASC"]],
      });

      return res.status(200).json({
        success: true,
        data: history,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to fetch issue",
      });
    }
  };
}

export const statusHistoryController = new StatusHistoryController();
