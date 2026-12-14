module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenStart

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

omit [Fintype I] in
theorem sel_card_prefix (u : OneTo f n) {A : ℕ} (h : A < bit n) :
    (sel f A).card = weight A 11 := by
  rw [sel,card_image_of_injOn (fun i hi j hj =>
    u i j (pick_lt h (mem_pick.mp hi).2) (pick_lt h (mem_pick.mp hj).2)),pick_card]

def Seen (v : I → Space 4) (f : ℕ → I) (j A : ℕ) : Prop :=
  ∃ B ≤ A, weight B 11 = 3 ∧ Face v (insert (f j) (sel f B))

def FirstStep (v : I → Space 4) (f : ℕ → I) (j : ℕ) : Prop :=
  (∃ A < bit j, Seen v f j A) ∧
  ∀ A, A < bit j → weight A 11 = 3 → ∀ x, x ∉ named f j →
    Face v (insert x (sel f A)) → Seen v f j A

def Steps (v : I → Space 4) (f : ℕ → I) (m n : ℕ) : Prop :=
  ∀ j, m+2 ≤ j → j < n → FirstStep v f j

def Eligible (v : I → Space 4) (f : ℕ → I) (j A : ℕ) : Prop :=
  weight A 11 = 3 ∧ ∃ x, x ∉ named f j ∧ Face v (insert x (sel f A))

theorem Start.find (w : Start v f s m) (g : Hull v)
    (low : m+2 ≤ n) (high : n < 11) (u : OneTo f n) :
    ∃ A < bit n, Eligible v f n A ∧ ∀ B < bit n, Eligible v f n B → A ≤ B := by
  obtain ⟨S,h,k,e⟩ := w.first g low
  obtain ⟨x,nx⟩ := g.outside (show (named f n).card < 11 by rw [u.named_card];exact high)
  obtain ⟨T,t,kt,y,ny,et⟩ := g.reach _ nx k h e
  obtain ⟨A,ha,eq⟩ := selection high.le t
  have valA : Eligible v f n A := by
    exact ⟨(sel_card_prefix u ha).symm.trans (by rwa [eq]),y,ny,by rwa [eq]⟩
  let good := (range (bit n)).filter (Eligible v f n)
  obtain ⟨b,hb,hm⟩ := good.exists_min_image id ⟨A,mem_filter.mpr ⟨mem_range.mpr ha,valA⟩⟩
  obtain ⟨o,d⟩ := mem_filter.mp hb
  exact ⟨b,mem_range.mp o,d,fun B l k => hm B (mem_filter.mpr ⟨mem_range.mpr l,k⟩)⟩

end
end EpsNets3D.Transversals.Eleven
