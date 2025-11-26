import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://sloupjwvtlpgzkdoafvo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNsb3Vwand2dGxwZ3prZG9hZnZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5MTA2MTYsImV4cCI6MjA3NzQ4NjYxNn0.VWCotYYDpqpznKSuD9lAeBVw4mO3Wz6qdPBxfID0jR4'

export const supabase = createClient(supabaseUrl, supabaseKey)
