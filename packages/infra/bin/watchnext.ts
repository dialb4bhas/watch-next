#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { WatchNextStack } from '../lib/watchnext-stack';

const app = new cdk.App();

const stage = app.node.tryGetContext('stage') || 'dev';
const stackName = `WatchNext-${stage}`;

new WatchNextStack(app, stackName, {
  stage,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1',
  },
  tags: {
    Project: 'WatchNext',
    Stage: stage,
    ManagedBy: 'CDK',
  },
});

app.synth();
