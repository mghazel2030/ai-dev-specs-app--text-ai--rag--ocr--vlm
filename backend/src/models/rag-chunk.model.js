/**
 * @file rag-chunk.model.js
 * @overview Existing backend/src/models/rag-chunk.model.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/** @file rag-chunk.model.js @overview Persistent per-owner RAG chunks and embedding vectors. */
import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  owner: {type: mongoose.Schema.Types.ObjectId, required: true, index: true},
  fileId: {type: mongoose.Schema.Types.ObjectId, required: true, index: true},
  filename: {type: String, required: true},
  index: {type: Number, required: true}, start: Number, end: Number,
  text: {type: String, required: true}, embedding: {type: [Number], required: true},
}, {timestamps: true});
schema.index({owner: 1, fileId: 1, index: 1}, {unique: true});
export const RagChunk = mongoose.model('RagChunk', schema);
