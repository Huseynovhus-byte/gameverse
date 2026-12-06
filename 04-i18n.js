/* =====================================================
   04-i18n.js
   Tərcümələr (Azərbaycan, Rus, Türk dilləri)
   Format:  "English mətn": [ Azərbaycanca, Rusca, Türkcə ]
   ===================================================== */

const I18N = {

  /* ----- Şifrə bərpası ----- */
  "Forgot password?": ["Şifrəni unutmusan?", "Забыли пароль?", "Şifreni mi unuttun?"],
  "Forgot password": ["Şifrəni unutmusan", "Забыли пароль", "Şifreni mi unuttun"],
  "Enter your account email. We will send you a 6-digit code.": ["Hesabının e-poçtunu yaz. Sənə 6 rəqəmli kod göndərəcəyik.", "Введите email аккаунта. Мы отправим 6-значный код.", "Hesabının e-postasını yaz. Sana 6 haneli bir kod göndereceğiz."],
  "Send code": ["Kod göndər", "Отправить код", "Kod gönder"],
  "Enter the code": ["Kodu daxil et", "Введите код", "Kodu gir"],
  "It is valid for 10 minutes.": ["10 dəqiqə etibarlıdır.", "Действует 10 минут.", "10 dakika geçerlidir."],
  "We sent a 6-digit code to ": ["6 rəqəmli kod göndərildi: ", "6-значный код отправлен на ", "6 haneli kod gönderildi: "],
  "New password (6+ characters)": ["Yeni şifrə (ən azı 6 simvol)", "Новый пароль (не менее 6 символов)", "Yeni şifre (6+ karakter)"],
  "Change password": ["Şifrəni dəyiş", "Изменить пароль", "Şifreyi değiştir"],
  "Resend code": ["Kodu yenidən göndər", "Отправить код ещё раз", "Kodu tekrar gönder"],
  "Email (for password reset)": ["E-poçt (şifrə bərpası üçün)", "Email (для восстановления пароля)", "E-posta (şifre sıfırlama için)"],
  "Enter a valid email address.": ["Düzgün e-poçt ünvanı yaz.", "Введите корректный email.", "Geçerli bir e-posta adresi gir."],
  "No account is linked to this email. Add an email in Settings first.": ["Bu e-poçta bağlı hesab yoxdur. Əvvəl Parametrlərdə e-poçt əlavə et.", "Нет аккаунта с этим email. Сначала добавьте email в настройках.", "Bu e-postaya bağlı hesap yok. Önce Ayarlar'dan e-posta ekle."],
  "Could not send the email. Try again later.": ["E-poçt göndərilmədi. Bir az sonra yenidən yoxla.", "Не удалось отправить письмо. Попробуйте позже.", "E-posta gönderilemedi. Biraz sonra tekrar dene."],
  "The code has expired. Request a new one.": ["Kodun vaxtı bitib. Yenisini istə.", "Срок кода истёк. Запросите новый.", "Kodun süresi doldu. Yenisini iste."],
  "Too many attempts. Request a new code.": ["Çox cəhd oldu. Yeni kod istə.", "Слишком много попыток. Запросите новый код.", "Çok fazla deneme. Yeni kod iste."],
  "Wrong code.": ["Kod yanlışdır.", "Неверный код.", "Kod yanlış."],
  "This email is already used.": ["Bu e-poçt artıq istifadə olunur.", "Этот email уже используется.", "Bu e-posta zaten kullanılıyor."],
  "Password changed. You can log in now.": ["Şifrə dəyişdirildi. İndi daxil ola bilərsən.", "Пароль изменён. Теперь можно войти.", "Şifre değiştirildi. Şimdi giriş yapabilirsin."],
  "Code sent to ": ["Kod göndərildi: ", "Код отправлен на ", "Kod gönderildi: "],
  "Could not send the email.": ["E-poçt göndərilmədi.", "Не удалось отправить письмо.", "E-posta gönderilemedi."],
  "Demo mode": ["Demo rejim", "Демо-режим", "Demo modu"],
  "No email server is running, so the code is shown here instead. Start the included Gameverse server to send it to Gmail.": ["E-poçt serveri işləmir, ona görə kod burada göstərilir. Gmail-ə göndərmək üçün Gameverse serverini işə sal.", "Почтовый сервер не запущен, поэтому код показан здесь. Запустите сервер Gameverse, чтобы отправлять на Gmail.", "E-posta sunucusu çalışmıyor, bu yüzden kod burada gösteriliyor. Gmail'e göndermek için Gameverse sunucusunu başlat."],

  /* ----- Liderlər cədvəli ----- */
  "Top XP": ["Ən çox XP", "Больше всего XP", "En çok XP"],
  "Most active": ["Ən aktiv", "Самые активные", "En aktif"],
  "Top critics": ["Ən yaxşı tənqidçilər", "Лучшие критики", "En iyi eleştirmenler"],
  "Longest streak": ["Ən uzun seriya", "Самая длинная серия", "En uzun seri"],
  "Climb the ranks by earning XP, posting, reviewing games and keeping your streak alive.": ["XP qazan, paylaşım et, oyunları qiymətləndir və seriyanı qoruyaraq yüksəl.", "Поднимайтесь в рейтинге: зарабатывайте XP, публикуйте, оценивайте игры и держите серию.", "XP kazan, paylaşım yap, oyunları değerlendir ve serini koruyarak yüksel."],
  "Champion": ["Çempion", "Чемпион", "Şampiyon"],
  "Your rank: #": ["Sənin yerin: #", "Ваше место: #", "Senin yerin: #"],
  "You are leading. Keep it up!": ["Sən liderisən. Belə davam et!", "Вы лидируете. Так держать!", "Lidersin. Böyle devam et!"],
  "Followers": ["İzləyicilər", "Подписчики", "Takipçiler"],
  "Streak": ["Seriya", "Серия", "Seri"],
  "Ratings": ["Qiymətləndirmələr", "Оценки", "Değerlendirmeler"],

  /* ----- Profil ----- */
  "Pick up to 5 favorites.": ["Ən çox 5 sevimli oyun seç.", "Выберите до 5 любимых игр.", "En fazla 5 favori oyun seç."],
  "Currently playing": ["Hazırda oynadığım", "Играю сейчас", "Şu an oynadıklarım"],
  "Games you are playing right now.": ["Hazırda oynadığın oyunlar.", "Игры, в которые вы играете сейчас.", "Şu an oynadığın oyunlar."],
  "Completed games": ["Bitirdiyim oyunlar", "Пройденные игры", "Bitirdiğim oyunlar"],
  "Games you have finished.": ["Bitirdiyin oyunlar.", "Игры, которые вы прошли.", "Bitirdiğin oyunlar."],

  /* ----- İcmalar ----- */
  "← All communities": ["← Bütün icmalar", "← Все сообщества", "← Tüm topluluklar"],
  "Most played games here": ["Burada ən çox oynanan oyunlar", "Самые популярные игры здесь", "Burada en çok oynanan oyunlar"],
  "Other communities": ["Digər icmalar", "Другие сообщества", "Diğer topluluklar"],
  "Joined": ["Qoşulub", "Вы в сообществе", "Katıldın"],
  "Join this community to post here.": ["Burada paylaşmaq üçün icmaya qoşul.", "Вступите в сообщество, чтобы публиковать здесь.", "Burada paylaşmak için topluluğa katıl."],
  "players ·": ["oyunçu ·", "игроков ·", "oyuncu ·"],
  "No data yet.": ["Hələ məlumat yoxdur.", "Данных пока нет.", "Henüz veri yok."],
  "Joined ": ["Qoşuldun: ", "Вы вступили: ", "Katıldın: "],
  "General": ["Ümumi", "Общее", "Genel"],
  "Follow players to chat with them. Only friends and past chats appear here.": ["Söhbət etmək üçün oyunçuları izlə. Burada yalnız dostların və əvvəlki söhbətlərin görünür.", "Подпишитесь на игроков, чтобы общаться. Здесь только друзья и прошлые чаты.", "Sohbet etmek için oyuncuları takip et. Burada yalnızca arkadaşların ve önceki sohbetlerin görünür."],

  /* ----- Açılış səhifəsi ----- */
  "Get started": ["Başla", "Начать", "Başla"],
  "Back": ["Geri", "Назад", "Geri"],
  "← Back": ["← Geri", "← Назад", "← Geri"],
  "The home for ": ["Oyunçuların evi: ", "Дом для ", "Oyuncuların evi: "],
  "gamers": ["gamerlər", "геймеров", "gamer'lar"],
  "Team up with players who share your games, skill level and language.": ["Oyunlarını, səviyyəni və dilini bölüşən oyunçularla komanda qur.", "Объединяйтесь с игроками, которые любят те же игры и говорят на вашем языке.", "Aynı oyunları, seviyeyi ve dili paylaşan oyuncularla takım kur."],
  "Rate & review": ["Qiymətləndir və rəy yaz", "Оценки и отзывы", "Değerlendir ve yorum yaz"],
  "Score the games you play and read what the community thinks.": ["Oynadığın oyunlara bal ver və icmanın fikrini oxu.", "Оценивайте игры и читайте мнения сообщества.", "Oynadığın oyunlara puan ver ve topluluğun görüşlerini oku."],
  "Join communities around your favorite games and post to the feed.": ["Sevimli oyunların ətrafındakı icmalara qoşul və lentdə paylaş.", "Вступайте в сообщества по любимым играм и публикуйте в ленте.", "Favori oyunlarına özel topluluklara katıl ve akışta paylaş."],
  "Earn XP, complete daily challenges and climb the leaderboard.": ["XP qazan, gündəlik tapşırıqları tamamla və liderlər cədvəlində yüksəl.", "Зарабатывайте XP, выполняйте задания и поднимайтесь в таблице лидеров.", "XP kazan, günlük görevleri tamamla ve liderlik tablosunda yüksel."],
  "Ready to join Gameverse?": ["Gameverse-ə qoşulmağa hazırsan?", "Готовы присоединиться к Gameverse?", "Gameverse'e katılmaya hazır mısın?"],
  "It takes less than a minute.": ["Bir dəqiqədən az çəkir.", "Это займёт меньше минуты.", "Bir dakikadan az sürer."],

  /* ----- Naviqasiya ----- */
  "Home": ["Ana səhifə", "Главная", "Ana Sayfa"],
  "Explore": ["Kəşf et", "Обзор", "Keşfet"],
  "Communities": ["İcmalar", "Сообщества", "Topluluklar"],
  "Find players": ["Oyunçu tap", "Поиск игроков", "Oyuncu bul"],
  "Messages": ["Mesajlar", "Сообщения", "Mesajlar"],
  "Leaderboard": ["Liderlər cədvəli", "Таблица лидеров", "Liderlik tablosu"],
  "My games": ["Oyunlarım", "Мои игры", "Oyunlarım"],
  "Profile": ["Profil", "Профиль", "Profil"],
  "Settings": ["Parametrlər", "Настройки", "Ayarlar"],
  "Search games, players, communities": ["Oyun, oyunçu və icma axtar", "Поиск игр, игроков и сообществ", "Oyun, oyuncu ve topluluk ara"],
  "Switch theme": ["Mövzunu dəyiş", "Сменить тему", "Temayı değiştir"],
  "Log out": ["Çıxış et", "Выйти", "Çıkış yap"],

  /* ----- Parametrlər ----- */
  "Manage your Gameverse account and experience.": ["Gameverse hesabını və təcrübəni idarə et.", "Управляйте аккаунтом Gameverse и настройками.", "Gameverse hesabını ve deneyimini yönet."],
  "Account & profile": ["Hesab və profil", "Аккаунт и профиль", "Hesap ve profil"],
  "Personalize how other players see you.": ["Digər oyunçuların səni necə görəcəyini tənzimlə.", "Настройте, как вас видят другие игроки.", "Diğer oyuncuların seni nasıl göreceğini özelleştir."],
  "Username": ["İstifadəçi adı", "Имя пользователя", "Kullanıcı adı"],
  "Username changes are unavailable in this demo.": ["Demo versiyada istifadəçi adını dəyişmək mümkün deyil.", "В демо-версии нельзя изменить имя пользователя.", "Demo sürümünde kullanıcı adı değiştirilemiyor."],
  "Bio": ["Haqqımda", "О себе", "Hakkımda"],
  "Profile photo": ["Profil şəkli", "Фото профиля", "Profil fotoğrafı"],
  "Upload photo": ["Şəkil yüklə", "Загрузить фото", "Fotoğraf yükle"],
  "Language": ["Dil", "Язык", "Dil"],
  "Save profile changes": ["Profil dəyişikliklərini saxla", "Сохранить изменения профиля", "Profil değişikliklerini kaydet"],
  "Appearance": ["Görünüş", "Внешний вид", "Görünüm"],
  "Choose how Gameverse looks.": ["Gameverse görünüşünü seç.", "Выберите оформление Gameverse.", "Gameverse görünümünü seç."],
  "Theme": ["Mövzu", "Тема", "Tema"],
  "Dark": ["Tünd", "Тёмная", "Koyu"],
  "Light": ["Açıq", "Светлая", "Açık"],
  "Privacy": ["Məxfilik", "Конфиденциальность", "Gizlilik"],
  "Control what other players can see.": ["Digər oyunçuların görə biləcəyi məlumatları idarə et.", "Управляйте тем, что видят другие игроки.", "Diğer oyuncuların neleri görebileceğini kontrol et."],
  "Show my online status": ["Onlayn statusumu göstər", "Показывать мой статус онлайн", "Çevrimiçi durumumu göster"],
  "Show my gaming activity": ["Oyun fəaliyyətimi göstər", "Показывать мою игровую активность", "Oyun etkinliğimi göster"],
  "Notifications": ["Bildirişlər", "Уведомления", "Bildirimler"],
  "Choose whether to receive in-app updates.": ["Tətbiqdaxili bildirişləri almağı seç.", "Выберите, получать ли уведомления в приложении.", "Uygulama içi bildirimleri almayı seç."],
  "Enable notifications": ["Bildirişləri aktiv et", "Включить уведомления", "Bildirimleri etkinleştir"],

  /* ----- Giriş / qeydiyyat ----- */
  "Find your squad, rate what you play and climb the leaderboard.": ["Komandanı tap, oynadığın oyunları qiymətləndir və liderlər cədvəlində yüksəl.", "Найди команду, оценивай игры и поднимайся в таблице лидеров.", "Ekibini bul, oynadığın oyunları değerlendir ve liderlik tablosunda yüksel."],
  "Log in": ["Daxil ol", "Войти", "Giriş yap"],
  "Create account": ["Hesab yarat", "Создать аккаунт", "Hesap oluştur"],
  "Password (6+ characters)": ["Şifrə (ən azı 6 simvol)", "Пароль (не менее 6 символов)", "Şifre (6+ karakter)"],
  "Repeat password": ["Şifrəni təkrar et", "Повторите пароль", "Şifreyi tekrarla"],
  "Accounts are stored in this browser only, so this is a demo login, not a production backend.": ["Hesablar yalnız bu brauzerdə saxlanılır. Bu, demo girişidir.", "Аккаунты хранятся только в этом браузере. Это демонстрационный вход.", "Hesaplar yalnızca bu tarayıcıda saklanır. Bu bir demo girişidir."],

  /* ----- Oyunlar / Explore ----- */
  "Explore games": ["Oyunları kəşf et", "Обзор игр", "Oyunları keşfet"],
  "Recommended for you": ["Sənin üçün tövsiyə olunanlar", "Рекомендуем вам", "Senin için önerilenler"],
  "Compare two games": ["İki oyunu müqayisə et", "Сравнить две игры", "İki oyunu karşılaştır"],
  "Choose a game": ["Oyun seç", "Выберите игру", "Oyun seç"],
  "Genre": ["Janr", "Жанр", "Tür"],
  "Platforms": ["Platformalar", "Платформы", "Platformlar"],
  "Rating": ["Reytinq", "Рейтинг", "Puan"],
  "Reviews": ["Rəylər", "Отзывы", "Değerlendirmeler"],
  "Write a review": ["Rəy yaz", "Написать отзыв", "Değerlendirme yaz"],
  "Update your review": ["Rəyini yenilə", "Обновить отзыв", "Değerlendirmeni güncelle"],
  "What did you think?": ["Necə düşündün?", "Что вы думаете?", "Ne düşündün?"],
  "Post review": ["Rəyi paylaş", "Опубликовать отзыв", "Değerlendirmeyi paylaş"],
  "Update": ["Yenilə", "Обновить", "Güncelle"],
  "Rate": ["Qiymətləndir", "Оценить", "Puan ver"],
  "Rate a game": ["Oyunu qiymətləndir", "Оценить игру", "Oyunu değerlendir"],

  /* ----- Axtarış ----- */
  "Games": ["Oyunlar", "Игры", "Oyunlar"],
  "Players": ["Oyunçular", "Игроки", "Oyuncular"],
  "Posts": ["Paylaşımlar", "Публикации", "Gönderiler"],
  "Search": ["Axtarış", "Поиск", "Arama"],
  "Results for ": ["Nəticələr: ", "Результаты: ", "Sonuçlar: "],
  "Type a game, player or community and press Enter.": ["Oyun, oyunçu və ya icma yazıb Enter düyməsinə bas.", "Введите игру, игрока или сообщество и нажмите Enter.", "Bir oyun, oyuncu veya topluluk yazıp Enter'a bas."],
  "No results. Try a different keyword.": ["Nəticə tapılmadı. Başqa söz yoxla.", "Ничего не найдено. Попробуйте другое слово.", "Sonuç bulunamadı. Başka bir kelime dene."],

  /* ----- Ana səhifə (feed) ----- */
  "Nothing here yet. Follow players to fill this feed.": ["Hələ heç nə yoxdur. Lentini doldurmaq üçün oyunçuları izlə.", "Пока ничего нет. Подпишитесь на игроков, чтобы заполнить ленту.", "Henüz bir şey yok. Akışını doldurmak için oyuncuları takip et."],
  "What are you playing, ": ["Nə oynayırsan, ", "Во что играешь, ", "Ne oynuyorsun, "],
  "Game (optional)": ["Oyun (istəyə bağlı)", "Игра (необязательно)", "Oyun (isteğe bağlı)"],
  "Community (optional)": ["İcma (istəyə bağlı)", "Сообщество (необязательно)", "Topluluk (isteğe bağlı)"],
  "Photo": ["Şəkil", "Фото", "Fotoğraf"],
  "Post": ["Paylaş", "Опубликовать", "Paylaş"],
  "Latest": ["Ən yenilər", "Последние", "En yeni"],
  "Trending": ["Populyar", "В тренде", "Trend"],
  "Following": ["İzlədiklərim", "Подписки", "Takip ettiklerim"],
  "Daily challenges": ["Gündəlik tapşırıqlar", "Ежедневные задания", "Günlük görevler"],
  "Finish all three for +20 XP": ["Hamısını tamamla və +20 XP qazan", "Выполните все три и получите +20 XP", "Üçünü de tamamla ve +20 XP kazan"],
  "Nothing here. Set a status in Explore.": ["Burada heç nə yoxdur. Explore bölməsində status seç.", "Здесь пока пусто. Установите статус в разделе обзора.", "Burada bir şey yok. Keşfet bölümünden durum belirle."],

  /* ----- Profil statistikası ----- */
  "Favorite games": ["Sevimli oyunlar", "Любимые игры", "Favori oyunlar"],
  "Stats": ["Statistika", "Статистика", "İstatistikler"],
  "Badges": ["Nişanlar", "Значки", "Rozetler"],
  "Follow": ["İzlə", "Подписаться", "Takip et"],
  "Unfollow": ["İzləmədən çıx", "Отписаться", "Takibi bırak"],
  "Message": ["Mesaj yaz", "Сообщение", "Mesaj"],
  "Save bio": ["Haqqımda məlumatını saxla", "Сохранить описание", "Hakkımda bilgisini kaydet"],

  /* ----- Bildirişlər (toast) ----- */
  "Level up! You’re level ": ["Səviyyə artdı! Yeni səviyyən: ", "Новый уровень! Ваш уровень: ", "Seviye atladın! Yeni seviyen: "],
  "Bio saved": ["Haqqımda məlumatı saxlanıldı", "Описание сохранено", "Hakkımda bilgisi kaydedildi"],
  "Profile settings saved": ["Profil parametrləri saxlanıldı", "Настройки профиля сохранены", "Profil ayarları kaydedildi"],

  /* ----- Oyun səhifəsi ----- */
  "No reviews yet. Be the first to rate this game.": ["Hələ rəy yoxdur. Bu oyunu ilk qiymətləndirən sən ol.", "Отзывов пока нет. Станьте первым, кто оценит игру.", "Henüz değerlendirme yok. Bu oyunu ilk değerlendiren sen ol."],
  "Players who love it": ["Bu oyunu sevənlər", "Кому нравится эта игра", "Bu oyunu sevenler"],
  "Open sessions": ["Açıq oyun sessiyaları", "Открытые игровые сессии", "Açık oyun oturumları"],
  "Similar games": ["Oxşar oyunlar", "Похожие игры", "Benzer oyunlar"],
  "Join": ["Qoşul", "Присоединиться", "Katıl"],
  "Leave": ["Ayrıl", "Покинуть", "Ayrıl"],
  "Open": ["Aç", "Открыть", "Aç"],
  "No sessions yet.": ["Hələ sessiya yoxdur.", "Пока нет сессий.", "Henüz oturum yok."],
  "No posts yet. Share the first one from Home.": ["Hələ paylaşım yoxdur. İlk paylaşımı Ana səhifədə et.", "Пока нет публикаций. Создайте первую на главной странице.", "Henüz gönderi yok. İlkini Ana Sayfa'da paylaş."],
  "Write a comment and press Enter": ["Şərh yaz və Enter düyməsinə bas", "Напишите комментарий и нажмите Enter", "Yorum yaz ve Enter'a bas"],
  "Short review": ["Qısa rəy", "Краткий отзыв", "Kısa değerlendirme"],
  "Add to library": ["Kitabxanaya əlavə et", "Добавить в библиотеку", "Kütüphaneye ekle"],
  "Playing": ["Oynayıram", "Играю", "Oynuyorum"],
  "Completed": ["Tamamlandı", "Пройдено", "Tamamlandı"],
  "Want to play": ["Oynamaq istəyirəm", "Хочу сыграть", "Oynamak istiyorum"],
  "Any game": ["İstənilən oyun", "Любая игра", "Herhangi bir oyun"],
  "Any skill": ["İstənilən səviyyə", "Любой уровень", "Herhangi bir seviye"],
  "Any language": ["İstənilən dil", "Любой язык", "Herhangi bir dil"],
  "Create a session": ["Sessiya yarat", "Создать сессию", "Oturum oluştur"],
  "When (e.g. Fri 20:00)": ["Nə vaxt (məs. Cümə 20:00)", "Когда (например, Пт 20:00)", "Ne zaman (örn. Cum 20:00)"],
  "Filter": ["Filtr", "Фильтр", "Filtre"],
  "Back to Explore": ["Kəşf et bölməsinə qayıt", "Вернуться к обзору", "Keşfet'e dön"],
  "Favorite": ["Sevimli", "Избранное", "Favori"],
  "Cancel": ["Ləğv et", "Отмена", "İptal"],

  /* ----- Xəta və uğur mesajları ----- */
  "Wrong username or password.": ["İstifadəçi adı və ya şifrə yanlışdır.", "Неверное имя пользователя или пароль.", "Kullanıcı adı veya şifre yanlış."],
  "That username is taken. Try another.": ["Bu istifadəçi adı artıq istifadə olunur. Başqasını yoxla.", "Это имя пользователя уже занято. Попробуйте другое.", "Bu kullanıcı adı alınmış. Başkasını dene."],
  "Passwords do not match.": ["Şifrələr uyğun gəlmir.", "Пароли не совпадают.", "Şifreler eşleşmiyor."],
  "Password needs at least 6 characters.": ["Şifrə ən azı 6 simvol olmalıdır.", "Пароль должен содержать не менее 6 символов.", "Şifre en az 6 karakter olmalı."],
  "Username must be 3–16 letters, numbers or underscores.": ["İstifadəçi adı 3–16 hərf, rəqəm və ya alt xətdən ibarət olmalıdır.", "Имя пользователя должно содержать 3–16 букв, цифр или подчёркиваний.", "Kullanıcı adı 3–16 harf, rakam veya alt çizgi içermeli."],
  "Rating saved": ["Qiymətləndirmə saxlanıldı", "Оценка сохранена", "Puan kaydedildi"],
  "Session posted: +15 XP": ["Sessiya paylaşıldı: +15 XP", "Сессия опубликована: +15 XP", "Oturum paylaşıldı: +15 XP"],
  "Added ": ["Əlavə edildi: ", "Добавлено: ", "Eklendi: "],
  " to your library": [" kitabxanana", " в вашу библиотеку", " kütüphanene"],
  "You can pick up to 5 favorites": ["Ən çox 5 sevimli oyun seçə bilərsən", "Можно выбрать до 5 любимых игр", "En fazla 5 favori oyun seçebilirsin"],
  "No posts about this game yet. Share one from Home.": ["Bu oyun haqqında paylaşım yoxdur. Ana səhifədən paylaş.", "Публикаций об этой игре пока нет. Создайте её на главной.", "Bu oyun hakkında gönderi yok. Ana Sayfa'dan paylaş."],

  /* ----- Sayğaclar və vaxt ----- */
  "Level ": ["Səviyyə ", "Уровень ", "Seviye "],
  " XP": [" XP", " XP", " XP"],
  " followers": [" izləyici", " подписчиков", " takipçi"],
  " following": [" izlənilən", " подписок", " takip edilen"],
  " posts": [" paylaşım", " публикаций", " gönderi"],
  " ratings": [" qiymətləndirmə", " оценок", " değerlendirme"],
  " members": [" üzv", " участников", " üye"],
  "-day streak": [" günlük seriya", "-дневная серия", " günlük seri"],
  " just now": [" indicə", "только что", "şimdi"],
  "m ago": [" dəq əvvəl", " мин. назад", " dk önce"],
  "h ago": [" saat əvvəl", " ч. назад", " sa. önce"],
  "d ago": [" gün əvvəl", " дн. назад", " gün önce"],

  /* ----- Müxtəlif ----- */
  "Nothing yet.": ["Hələ heç nə yoxdur.", "Пока ничего нет.", "Henüz bir şey yok."],
  "None yet.": ["Hələ yoxdur.", "Пока нет.", "Henüz yok."],
  "None yet": ["Hələ yoxdur", "Пока нет", "Henüz yok"],
  "Online": ["Onlayn", "В сети", "Çevrimiçi"],
  "Offline": ["Oflayn", "Не в сети", "Çevrimdışı"],
  "Like": ["Bəyən", "Нравится", "Beğen"],
  "Comment": ["Şərh", "Комментарий", "Yorum"],
  "Send": ["Göndər", "Отправить", "Gönder"],
  "Send a message": ["Mesaj göndər", "Отправить сообщение", "Mesaj gönder"],
  "Type a message...": ["Mesaj yaz...", "Введите сообщение...", "Mesaj yaz..."],
  "No messages yet.": ["Hələ mesaj yoxdur.", "Сообщений пока нет.", "Henüz mesaj yok."],
  "Start a conversation": ["Söhbətə başla", "Начать разговор", "Sohbet başlat"],
  "Search players": ["Oyunçu axtar", "Поиск игроков", "Oyuncu ara"],
  "Search communities": ["İcmaları axtar", "Поиск сообществ", "Toplulukları ara"],
  "Create post": ["Paylaşım yarat", "Создать публикацию", "Gönderi oluştur"],
  "No communities found.": ["İcma tapılmadı.", "Сообщества не найдены.", "Topluluk bulunamadı."],
  "No players found.": ["Oyunçu tapılmadı.", "Игроки не найдены.", "Oyuncu bulunamadı."],
  "No posts yet.": ["Hələ paylaşım yoxdur.", "Публикаций пока нет.", "Henüz gönderi yok."],
  "See all": ["Hamısına bax", "Посмотреть все", "Tümünü gör"],
  "All": ["Hamısı", "Все", "Tümü"],
  "Online players": ["Onlayn oyunçular", "Игроки онлайн", "Çevrimiçi oyuncular"],
  "Your library": ["Kitabxanan", "Ваша библиотека", "Kütüphanen"],
  "No games yet.": ["Hələ oyun yoxdur.", "Игр пока нет.", "Henüz oyun yok."],
  "New post": ["Yeni paylaşım", "Новая публикация", "Yeni gönderi"],
  "Post something to your feed.": ["Lentində nəsə paylaş.", "Опубликуйте что-нибудь в ленте.", "Akışında bir şey paylaş."],
  "Your profile": ["Profilin", "Ваш профиль", "Profilin"],
  "Save": ["Saxla", "Сохранить", "Kaydet"],
  "Edit profile": ["Profili redaktə et", "Редактировать профиль", "Profili düzenle"],
  "No favorite games yet.": ["Hələ sevimli oyun yoxdur.", "Любимых игр пока нет.", "Henüz favori oyun yok."],
  "Select a game": ["Oyun seç", "Выберите игру", "Oyun seç"],
  "Anytime": ["İstənilən vaxt", "В любое время", "Her zaman"],
  "Today": ["Bu gün", "Сегодня", "Bugün"],
  "Tomorrow": ["Sabah", "Завтра", "Yarın"],
  "Online status": ["Onlayn status", "Статус онлайн", "Çevrimiçi durumu"],
  "Gaming activity": ["Oyun fəaliyyəti", "Игровая активность", "Oyun etkinliği"],
  "Save changes": ["Dəyişiklikləri saxla", "Сохранить изменения", "Değişiklikleri kaydet"]
};


/* ---------- Tərcümə funksiyaları ---------- */

// Seçilmiş dilin indeksi: 0=az, 1=ru, 2=tr, -1=English (tərcümə yoxdur)
function langCode() {
  const v = (me && me.settings && me.settings.language) || 'English';
  return v === 'Azerbaijani' ? 0
       : v === 'Russian'     ? 1
       : v === 'Turkish'     ? 2
       :                      -1;
}

// Mətni tərcümə edir (ən uzun açardan başlayaraq əvəz edir)
function trText(s) {
  const i = langCode();
  if (i < 0) return s;

  let out = s;
  const entries = Object.entries(I18N).sort((a, b) => b[0].length - a[0].length);

  for (const [k, v] of entries) {
    out = out.split(k).join(v[i]);
  }
  return out;
}

// Səhifədəki bütün mətnləri və placeholder-ləri tərcümə edir
function translatePage(root = document) {
  const i = langCode();
  if (i < 0) return;

  // Mətn düyünləri
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while (n = w.nextNode()) {
    if (n.nodeValue.trim()) n.nodeValue = trText(n.nodeValue);
  }

  // Atributlar
  root.querySelectorAll('input[placeholder],textarea[placeholder],input[aria-label],button[aria-label],[data-tip]').forEach(el => {
    for (const a of ['placeholder', 'aria-label', 'data-tip']) {
      if (el.hasAttribute(a)) el.setAttribute(a, trText(el.getAttribute(a)));
    }
  });
}

// Qısa bildiriş göstərir (2.6 saniyə)
function toast(t) {
  const e = $('#toast');
  e.textContent = trText(t);
  e.style.display = 'block';

  clearTimeout(toast.k);
  toast.k = setTimeout(() => e.style.display = 'none', 2600);
}

// Modal pəncərə açır
function modal(h) {
  const m = document.createElement('div');
  m.className = 'ov';
  m.innerHTML = `<div class="md" role="dialog" aria-modal="true">${h}</div>`;

  // Kənara və ya [data-x] elementinə basanda bağlanır
  m.onclick = e => {
    if (e.target === m || e.target.closest('[data-x]')) m.remove();
  };

  document.body.appendChild(m);
  translatePage(m);
}
