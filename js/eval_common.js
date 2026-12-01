function initEvalPage(storageKey) {
  const docEl = document.getElementById('evalDocContent');
  const btnEdit = document.getElementById('btnToggleEdit');

  window.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      docEl.innerHTML = saved;
    }
    bindPlaceholders();
    docEl.addEventListener('input', () => {
      try { localStorage.setItem(storageKey, docEl.innerHTML); } catch (e) {}
    });
  });

  window.toggleEditMode = function () {
    const isEditing = document.body.classList.toggle('edit-mode');
    docEl.contentEditable = isEditing ? 'true' : 'false';
    btnEdit.classList.toggle('editing', isEditing);
    btnEdit.innerHTML = isEditing ? '✏️ 直接編輯模式：開啟中' : '🔒 檢視模式（點擊開啟編輯）';
  };

  window.resetEvaluationData = function () {
    if (confirm('確定要還原為此分冊的預設內容嗎？您手動修改的文字或上傳照片將會重設。')) {
      localStorage.removeItem(storageKey);
      location.reload();
    }
  };

  function bindPlaceholders() {
    docEl.querySelectorAll('.photo-placeholder').forEach(box => {
      box.onclick = (e) => {
        e.preventDefault();
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = () => {
          const file = input.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const img = document.createElement('img');
            img.src = ev.target.result;
            img.style.width = '100%';
            img.style.height = '185px';
            img.style.objectFit = 'cover';
            img.style.display = 'block';
            box.replaceWith(img);
            try { localStorage.setItem(storageKey, docEl.innerHTML); } catch (err) {}
          };
          reader.readAsDataURL(file);
        };
        input.click();
      };
    });
  }
}
