Spin Everything Up                                                                                           
 Backend (Terminal 1):                                                                         
                            
 ```bash                                                                  
                               
   cd ~/ws_js/reptrackrr-backend                                                     
                        
   cp .env.example .env          # fill in Stripe keys + DB creds when ready                                                                                                     
   docker compose up             # starts Postgres + Django on :8000                                                                                                             
   # First time only:                                                                  
                      
   docker compose exec api python manage.py migrate                                                                                                                              
   docker compose exec api python manage.py createsuperuser                                                                                                                      
 ```
 
 Frontend (Terminal 2):                                                                        
                             
 ```bash
                               
   cd ~/ws_js/reptrackrr                                                             
                        
   cp .env.example .env.local    # fill in VITE_BACKEND_URL=http://localhost:8000                                                                                                
   npm run dev                   # http://localhost:5173                                                                                                                         
 ```                                                                                                  
 Stripe webhook forwarding (Terminal 3, for testing payments):                                                                                                 
 ```bash                                                                                                                                                                         
   stripe listen --forward-to localhost:8000/api/v1/stripe/webhook/                                                                                                              
   # Copy the whsec_xxx it prints → paste into .env as STRIPE_WEBHOOK_SECRET                                                                                                     
 ```                                                                      
                           
 Admin panel → http://localhost:8000/admin/                                                             
 
 ────────────────────────────────────────────────────────────────────────────────                                                                  
                             
 Now documenting the frontend. Writing a OVERVIEW.md in each folder:Now a top-level project doc:Done. FYI — git gave a heads-up that reptrackrr-backend has its own .git inside  
 the workspace repo. That's fine for now, but worth knowing:                                                                 
                             
 ```bash                                                                                                                                                                         
   # If you ever want to track them separately (recommended):                                                                                                                    
   # Each project already has its own git repo and can be pushed independently.                                                                                                  
   # Just push from inside each folder:                                                                                                                                          
   cd ~/ws_js/reptrackrr && git remote add origin <your-repo-url> && git push                                                                                                    
   cd ~/ws_js/reptrackrr-backend && git remote add origin <your-repo-url> && git push      