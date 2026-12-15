module

public import EpsNetsAnalysis.Transversals.Shared.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


variable {v : V} {f : Ω → Finset I} {U : Finset I}

omit [DecidableEq I] [Fintype I] [Fintype V] in
theorem one (e : ∀ z, Unique U (f z))
    (g : ∀ j, row j = v → ∀ i, R i j → i ∈ U)
    (x : Word Ω m) (S : Finset (Fin m))
    (h : S ∈ (library R row v f).image (panel x)) (b : S.Nonempty) :
    ∃ i, ∀ j, row j = v → panel x (agenda R f j)=S → R i j := by
  obtain ⟨k,a⟩ := b
  obtain ⟨T,u,rfl⟩ := mem_image.mp h
  obtain ⟨l,w,rfl⟩ := mem_image.mp u
  obtain ⟨i,p,q⟩ := in_panel.mp a
  refine ⟨i,fun j r eq => ?_⟩
  obtain ⟨i',p',q'⟩ := in_panel.mp (eq.symm ▸ a : k ∈ panel x (agenda R f j))
  have eq' := e (x k) _ p (g _ (mem_filter.mp w).2 _ q) _ p' (g _ r _ q')
  exact eq'.symm ▸ q'

omit [Fintype I] [Fintype V] in
theorem few (e : ∀ z, Unique U (f z))
    (g : ∀ j, row j = v → ∀ i, R i j → i ∈ U)
    (T : 1 ≤ t) (x : Word Ω (batch d t)) (y : Fin (batch d t) → Bool)
    (a : large d t (library R row v f) x) :
    cost R row v (kept f x y) ≤ ((missing (library R row v f) x y).card:ℝ) := by
  let Z := missing (library R row v f) x y
  have b (S : ↥Z) : ∃ i, ∀ j,row j = v → panel x (agenda R f j) = S.val → R i j := by
    have m := (mem_filter.mp S.property).1
    refine one e g x _ m (card_pos.mp ?_)
    obtain ⟨L,k,u⟩ := mem_image.mp m
    rw [←u]
    exact_mod_cast (beta_pos d T).trans_le (a L k)
  choose repair h using b
  have cover : Cover (rest R row v (kept f x y)) (univ.image repair) := by
    rintro ⟨j,r,n⟩
    let S : ↥Z := ⟨_,missing_mem r n⟩
    exact ⟨_,mem_image_of_mem repair (mem_univ S),h S j r rfl⟩
  refine Nat.cast_le.mpr (cover.opt_le.trans (card_image_le.trans ?_))
  simp [Z]

omit [Fintype I] [Fintype V] in
theorem average (e : ∀ z, Unique U (f z))
    (g : ∀ j, row j = v → ∀ i, R i j → i ∈ U)
    (D : 4 ≤ d) (T : 1 ≤ t) (b : cheap R row t)
    (P : Law Ω) {B : Ω → Test d}
    (h : ∀ S ∈ library R row v f, Strict B S ∧ 1/t ≤ mass P S) :
    (iid (batch d t) P).avg (fun x => (draws _ (bounds D T)).avg
      (fun y => cost R row v (kept f x y))) ≤ 2 := by
  let H := library R row v f
  let L := draws (Fin (batch d t)) (bounds D T)
  let Q := iid (batch d t) P
  have u (x : Word Ω (batch d t)) :
      L.avg (fun y => cost R row v (kept f x y)) ≤ penalty d t H x + 1 := by
    rw [penalty]
    split
    · rename_i c
      rw [zero_add]
      apply (L.avg_le (fun y => few e g T x y c)).trans
      apply thinning_cost (B:=B ∘ x) (H:=H.image (panel x)) D T
      intro S m
      obtain ⟨A,l,rfl⟩ := mem_image.mp m
      exact ⟨panel_strict x (h A l).1,c A l⟩
    exact L.avg_mono fun y => (cap b _ _).trans (le_add_of_nonneg_right zero_le_one)
  apply (Q.avg_le u).trans
  rw [Law.avg_add, Law.avg_const]
  linarith only [show Q.avg (penalty d t H) ≤ 1 from expected_penalty D T P h]

end
end EpsNets3D.Transversals.Shared
