#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { AssessmentCdkStack } from '../lib/assessment-cdk-stack';

const app = new cdk.App();
new AssessmentCdkStack(app, 'AssessmentCdkStack');
