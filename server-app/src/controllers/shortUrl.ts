import express from 'express';
import { urlModel } from '../model/shortUrl';

export const createUrl = async (req: express.Request, res: express.Response) => {
  try {
    console.log("The full Url is ", req.body.fullUrl);
    const { fullUrl } = req.body;
    const urlFound = await urlModel.find({ fullUrl });

    if (urlFound.length > 0) {
      res.status(409).send(urlFound);
    } else {
      const shorUrl = await urlModel.create({ fullUrl });
      res.status(201).send(shorUrl);
    }
  } catch (error) {
    res.status(500).send({ "message": "Something went wrong" });
  }
};

export const getAllUrl = async (req: express.Request, res: express.Response) => {
  try {
    const shortUrls = await urlModel.find().sort({ createdAt: -1 });

    if (shortUrls.length < 0) {
      res.status(404).send({ "message": "No shortURLs found" });
    } else {
      res.status(200).send(shortUrls);
    }
  } catch (error) {
    res.status(500).send({ "message": "Something went wrong" });
  }
};

export const getUrl = async (req: express.Request, res: express.Response) => {
  try {
    const shortUrl = await urlModel.findOne({ shortUrl: req.params.id });
    console.log("Short URL found:", shortUrl);
    if (!shortUrl) {
      res.status(404).send({ "message": "ShortURL not found" });
    } else {
      shortUrl.clicks ++;  
      await shortUrl.save();
      res.redirect(`${shortUrl.fullUrl}`);
    }
  } catch (error) {
    res.status(500).send({ "message": "Something went wrong" });
  }
};

export const deleteUrl = async (req: express.Request, res: express.Response) => {
  try {
    const deletedUrl = await urlModel.findByIdAndDelete({_id : req.params.id});

    if (deletedUrl) {
      res.status(200).send({ "message": "Request Url deleted successfully" });
    } else {
      res.status(404).send({ "message": "ShortURL not found" });
    }
  } catch (error) {
    res.status(500).send({ "message": "Something went wrong" });
  }
};