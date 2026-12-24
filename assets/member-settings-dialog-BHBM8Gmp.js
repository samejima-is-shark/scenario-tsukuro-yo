import{a as e,c as t,i as n,t as r}from"./member-identity-list-OwxN9DUj.js";import{n as i,s as a}from"./auth-client-D4XASf0u.js";import{a as o,c as s,i as c,n as l,o as u,r as d,s as f,t as p}from"./member-profile-cache-DjPRu59h.js";function m(){return`
    <dialog class="editor-member-menu member-settings-modal" id="editorMemberMenu" aria-labelledby="editorMemberMenuName">
      <div class="editor-member-menu-head">
        <div>
          <span>MEMBER SETTINGS</span>
          <strong id="editorMemberMenuName">ユーザー設定</strong>
        </div>
        <button class="editor-member-menu-close" id="editorMemberMenuClose" type="button" aria-label="閉じる" data-tooltip="閉じる"><span aria-hidden="true">&times;</span></button>
      </div>
      <div class="editor-member-menu-body">
        <section class="editor-member-menu-section" aria-labelledby="editorMemberProfileTitle">
          <span>MEMBER PROFILE</span>
          <h2 id="editorMemberProfileTitle">ユーザー名</h2>
          <form class="editor-member-menu-form" id="editorMemberProfileForm">
            <input id="editorMemberDisplayName" type="text" maxlength="24" autocomplete="nickname" aria-label="ユーザー名" required>
            <button type="submit" id="editorMemberProfileSubmit">変更を保存</button>
          </form>
          <p class="editor-member-menu-identity" id="editorMemberAccountIdentity" hidden></p>
          <p class="editor-member-menu-status" id="editorMemberMenuStatus" role="status" aria-live="polite" hidden></p>
        </section>
        <section class="editor-member-menu-section" aria-labelledby="editorMemberAuthTitle">
          <span>AUTHENTICATION</span>
          <h2 id="editorMemberAuthTitle">連携</h2>
          <div class="editor-member-menu-identities" id="editorMemberIdentityList" aria-live="polite" aria-busy="true"><p>連携状態を確認しています。</p></div>
        </section>
        <section class="editor-member-menu-section" aria-labelledby="editorMemberPlanTitle">
          <span>PLAN</span>
          <h2 id="editorMemberPlanTitle">現在のプラン</h2>
          <div class="editor-member-menu-plan"><strong>FREE</strong><p>編集・プレビュー・ローカル保存・クラウド保存を利用できます。</p></div>
        </section>
        <section class="editor-member-menu-section editor-member-menu-section--plan-preview" id="editorMemberPlanPreview" hidden aria-labelledby="editorMemberPlanPreviewTitle">
          <span>LOCAL TEST</span>
          <h2 id="editorMemberPlanPreviewTitle">画像権限の確認</h2>
          <p>このPC上だけで、画像欄の無料会員・支援会員表示を切り替えます。</p>
          <div class="editor-member-menu-plan-preview" role="group" aria-label="画像権限のテスト表示">
            <button type="button" data-image-plan-preview="free">無料会員</button>
            <button type="button" data-image-plan-preview="supporter">支援会員</button>
          </div>
          <p class="editor-member-menu-plan-preview-status" id="editorMemberPlanPreviewStatus" aria-live="polite"></p>
        </section>
        <section class="editor-member-menu-section editor-member-menu-section--account" aria-labelledby="editorMemberAccountTitle">
          <span>ACCOUNT</span>
          <h2 id="editorMemberAccountTitle">この端末からログアウト</h2>
          <button class="editor-member-menu-logout" id="editorMemberMenuLogout" type="button">ログアウト</button>
        </section>
        <section class="editor-member-menu-section editor-member-menu-section--danger" aria-labelledby="editorMemberDeleteTitle">
          <span>DELETE ACCOUNT</span>
          <h2 id="editorMemberDeleteTitle">アカウントを削除</h2>
          <p>クラウドに保存したシナリオを含む、アカウント内のデータを完全に削除します。</p>
          <button class="editor-member-menu-delete" type="button" disabled>アカウントを削除 <small>準備中</small></button>
          <p class="editor-member-menu-note">再認証と専用の安全なサーバー処理を整えてから有効化します。</p>
        </section>
      </div>
    </dialog>`}function h(){return document.getElementById(`editorMemberMenu`)||(document.body.insertAdjacentHTML(`beforeend`,m()),document.getElementById(`editorMemberMenu`))}function g(e,t,n=`info`){e.textContent=t,e.dataset.state=n,e.hidden=!1}function _({user:m,trigger:_,onProfileSaved:v=()=>{},onSignedOut:y=()=>{}}){if(!m||!_)return null;let b=h(),x=b.querySelector(`#editorMemberProfileForm`),S=b.querySelector(`#editorMemberDisplayName`),C=b.querySelector(`#editorMemberProfileSubmit`),w=b.querySelector(`#editorMemberAccountIdentity`),T=b.querySelector(`#editorMemberIdentityList`),E=b.querySelector(`#editorMemberMenuStatus`),D=b.querySelector(`#editorMemberMenuLogout`),O=b.querySelector(`#editorMemberPlanPreview`),k=b.querySelector(`#editorMemberPlanPreviewStatus`),A=c(m.id);A&&(S.value=A);let j=()=>{w.textContent=`ログイン中: ${m.email||`メールアドレス未設定`}`,w.hidden=!1},M=()=>{let e=d(m.id);return e?(r(T,e.providers.map(e=>({provider:e})),null),!0):!1},N=async()=>{let[e,t]=await Promise.all([f(),i()]),{data:n,error:a}=e;a||!n?.display_name?g(E,`ユーザー設定を読み込めませんでした。時間をおいて再度お試しください。`,`error`):(S.value=n.display_name,u(m.id,n.display_name),v(n.display_name));let{identities:s,error:c}=t;c||o(m.id,s),r(T,s,c)},P=()=>{if(!e()||!O||!k)return;let t=n();O.hidden=!1,k.textContent=`現在は${t===`free`?`無料会員`:`支援会員`}として画像欄を表示しています。`,O.querySelectorAll(`[data-image-plan-preview]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.imagePlanPreview===t)})};return _.addEventListener(`click`,()=>{j(),M(),b.open||b.showModal(),N(),P()}),b.querySelector(`#editorMemberMenuClose`)?.addEventListener(`click`,()=>b.close()),b.addEventListener(`click`,e=>{e.target===b&&b.close()}),O?.addEventListener(`click`,e=>{let n=e.target.closest(`[data-image-plan-preview]`);n&&(t(n.dataset.imagePlanPreview),P())}),P(),j(),M(),x?.addEventListener(`submit`,async e=>{e.preventDefault(),C.disabled=!0;let{data:t,error:n}=await s(S.value);if(C.disabled=!1,n){g(E,n.message||`ユーザー名を保存できませんでした。`,`error`);return}S.value=t.display_name,u(m.id,t.display_name),v(t.display_name),g(E,`ユーザー名を保存しました。`,`success`)}),D?.addEventListener(`click`,async()=>{D.disabled=!0;let{error:e}=await a();if(e){D.disabled=!1,g(E,`ログアウトできませんでした。時間をおいて再度お試しください。`,`error`);return}l(m.id),p(m.id),b.close(),y()}),{dialog:b,refresh:N}}export{_ as t};