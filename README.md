# 1. XSS - Cross-Site Scripting
Ändra från innerHTML till textContent i JS där inputfälten är kopplade. Vi bytte ut innerHTML till textContent där vi validerade informationen från användaren.
# 2. Insecure Storage
Lösenordet lagrades i localstorage, borde varit cookies med secure och HttpOnly-flaggor. Osäker lagring.
# 3. Informationsläckage
Lösenordet skrivs ut på sidan i felmeddelandet när man försöker logga in. Vi tog bort det och användarnamnet från felmeddelandet i JS.
Loggar i konsolen ska tas bort, den anger token.
# 4. Bekräfta kritiska åtgärder
Knappen ta bort konto ska inte leda till handling direkt utan man borde behöva ge en validering. Vi gjorde även om till eventlistener i stället för inline event.
# 5. Autentisering och sessionshantering
Token borde vara sessionstorage istället för localstorage för att rensa när fliken stängs.
# 6. Frontend validering
Lagt in required och minlength på inputfälten där det behövts.
Lagt till säkerhetsindikator vid formuläret.