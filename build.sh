#!/bin/bash
echo "Building NCA-ECC Workforce Optimization System for Vercel Deployment"
echo "================================================================"

echo "Installing Vercel CLI..."
npm install -g vercel

echo "Logging into Vercel..."
vercel login

echo "Deploying to Vercel..."
vercel

echo "Deployment completed!"