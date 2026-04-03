import { eq, and, like, between, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, jobs, jobSeekerProfiles, workExperience, applications, applicationReviews } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.clerkId) {
    throw new Error("User clerkId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      clerkId: user.clerkId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (ENV.clerkAdminUserIds.includes(user.clerkId)) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByClerkId(clerkId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Job queries
export async function getJobById(jobId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(jobs).where(eq(jobs.id, jobId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getActiveJobs(filters?: { title?: string; location?: string; jobType?: string; salaryMin?: number; salaryMax?: number }) {
  const db = await getDb();
  if (!db) return [];

  const conditions: any[] = [eq(jobs.status, "active")];

  if (filters?.title) {
    conditions.push(like(jobs.title, `%${filters.title}%`));
  }
  if (filters?.location) {
    conditions.push(like(jobs.location, `%${filters.location}%`));
  }
  if (filters?.jobType) {
    conditions.push(eq(jobs.jobType, filters.jobType as any));
  }

  return db.select().from(jobs).where(and(...conditions)).orderBy(desc(jobs.createdAt));
}

export async function getEmployerJobs(employerId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(jobs).where(eq(jobs.employerId, employerId)).orderBy(desc(jobs.createdAt));
}

export async function getEmployerApplications(employerId: number) {
  const db = await getDb();
  if (!db) return [];

  // Get all jobs for this employer, then get all applications for those jobs
  const employerJobs = await db.select({ id: jobs.id }).from(jobs).where(eq(jobs.employerId, employerId));
  const jobIds = employerJobs.map(j => j.id);
  
  if (jobIds.length === 0) return [];
  
  return db.select().from(applications).where(
    eq(applications.jobId, jobIds[0])
  ).orderBy(desc(applications.appliedAt));
}

export async function createJob(job: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(jobs).values(job);
  return result;
}

export async function updateJob(jobId: number, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(jobs).set(updates).where(eq(jobs.id, jobId));
}

export async function deleteJob(jobId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.delete(jobs).where(eq(jobs.id, jobId));
}

// Job Seeker Profile queries
export async function getJobSeekerProfile(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(jobSeekerProfiles).where(eq(jobSeekerProfiles.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createJobSeekerProfile(profile: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(jobSeekerProfiles).values(profile);
}

export async function updateJobSeekerProfile(userId: number, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(jobSeekerProfiles).set(updates).where(eq(jobSeekerProfiles.userId, userId));
}

// Work Experience queries
export async function getWorkExperience(profileId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(workExperience).where(eq(workExperience.profileId, profileId)).orderBy(desc(workExperience.startDate));
}

export async function addWorkExperience(experience: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(workExperience).values(experience);
}

export async function updateWorkExperience(experienceId: number, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(workExperience).set(updates).where(eq(workExperience.id, experienceId));
}

export async function deleteWorkExperience(experienceId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.delete(workExperience).where(eq(workExperience.id, experienceId));
}

// Application queries
export async function getApplicationById(applicationId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(applications).where(eq(applications.id, applicationId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserApplications(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(applications).where(eq(applications.userId, userId)).orderBy(desc(applications.appliedAt));
}

export async function getJobApplications(jobId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(applications).where(eq(applications.jobId, jobId)).orderBy(desc(applications.appliedAt));
}

export async function createApplication(application: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(applications).values(application);
}

export async function updateApplicationStatus(applicationId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(applications).set({ status: status as any, updatedAt: new Date() }).where(eq(applications.id, applicationId));
}

export async function checkApplicationExists(jobId: number, userId: number) {
  const db = await getDb();
  if (!db) return false;

  const result = await db.select().from(applications).where(and(eq(applications.jobId, jobId), eq(applications.userId, userId))).limit(1);
  return result.length > 0;
}

// Application Review queries
export async function getApplicationReview(applicationId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(applicationReviews).where(eq(applicationReviews.applicationId, applicationId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createApplicationReview(review: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(applicationReviews).values(review);
}

export async function updateApplicationReview(applicationId: number, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(applicationReviews).set(updates).where(eq(applicationReviews.applicationId, applicationId));
}
