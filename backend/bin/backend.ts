#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { CIMSStack104101 } from '../lib/backend-stack';

const app = new cdk.App();
new CIMSStack104101(app, 'CIMSStack104101', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});
