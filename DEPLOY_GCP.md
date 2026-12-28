# Deploying LEONIDA 100% to Google Cloud Run + Firestore

This app is zero-dependency Node.js (`>= 20`) and automatically switches from local JSON storage to **Google Cloud Firestore** when running on **Google Cloud Run**.

## 1. Prerequisites
- A Google Cloud Project with billing enabled
- `gcloud` CLI authenticated (`gcloud auth login`)

## 2. Enable Required APIs & Create Firestore Database (Native Mode)
```bash
export PROJECT_ID="your-gcp-project-id"
export REGION="europe-west2"

gcloud config set project "$PROJECT_ID"
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  artifactregistry.googleapis.com \
  firestore.googleapis.com \
  secretmanager.googleapis.com

# Create the default Firestore database (skip if you already have one)
gcloud firestore databases create --location="$REGION" --type=firestore-native
```

## 3. Store `SESSION_SECRET` in Secret Manager (Least-Privilege Access)
Never pass `SESSION_SECRET` through plaintext `--set-env-vars`. Store it in **Google Cloud Secret Manager** and grant access only to the Cloud Run runtime service account:

```bash
# Identify the runtime service account (or create a dedicated service account)
export PROJECT_NUMBER=$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')
export RUNTIME_SA="${PROJECT_NUMBER}-compute@developer.gserviceaccount.com"

# Create the secret and add a cryptographically random 32-byte hex value
gcloud secrets create leonida-session-secret --replication-policy="automatic"
openssl rand -hex 32 | tr -d '\n' | gcloud secrets versions add leonida-session-secret --data-file=-

# Restrict secret access strictly to the Cloud Run runtime service account
gcloud secrets add-iam-policy-binding leonida-session-secret \
  --member="serviceAccount:${RUNTIME_SA}" \
  --role="roles/secretmanager.secretAccessor"

# Grant the runtime service account access to Firestore
gcloud projects add-iam-policy-binding "$PROJECT_ID" \
  --member="serviceAccount:${RUNTIME_SA}" \
  --role="roles/datastore.user"
```

## 4. Deploy to Cloud Run Using `--set-secrets`
```bash
cd gta6-100-tracker

gcloud run deploy leonida-100-tracker \
  --source . \
  --region "$REGION" \
  --service-account "$RUNTIME_SA" \
  --allow-unauthenticated \
  --memory 512Mi \
  --min-instances 0 \
  --max-instances 5 \
  --set-env-vars "NODE_ENV=production,STORAGE_BACKEND=firestore,GOOGLE_CLOUD_PROJECT=${PROJECT_ID}" \
  --set-secrets "SESSION_SECRET=leonida-session-secret:latest"
```

## 5. (Optional) Enable "Continue with Google" Sign-In
Username & Password accounts work immediately out of the box (no email required). To also display a **Continue with Google** button:
1. Go to **Google Cloud Console → APIs & Services → Credentials → Create Credentials → OAuth client ID → Web application**.
2. Add your Cloud Run URL (e.g., `https://leonida-100-tracker-xxxxx.europe-west2.run.app`) under **Authorized JavaScript origins**.
3. Copy the Client ID (`xxxx.apps.googleusercontent.com`) and update the Cloud Run service:
```bash
gcloud run services update leonida-100-tracker \
  --region "$REGION" \
  --update-env-vars "GOOGLE_CLIENT_ID=YOUR_CLIENT_ID.apps.googleusercontent.com"
```

## 6. Verify Health
```bash
curl https://<YOUR-CLOUD-RUN-URL>/api/health
# Expected: {"ok":true,"storage":"firestore","googleAuthEnabled":false,"uptimeSec":...}
```
