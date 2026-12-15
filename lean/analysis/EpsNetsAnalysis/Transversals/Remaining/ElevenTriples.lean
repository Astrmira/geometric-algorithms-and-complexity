module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSigns

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

theorem Board.omit_one (q : Board m W n) (a b c d : ℕ)
    (ha : a < 11) (hb : b < 11) (hc : c < 11) (hd : d < 11)
    (sz : weight (M4 a b c d) 11 = 4)
    (h₀ : ¬q.C (M3 b c d)) (h₁ : ¬q.C (M3 a c d))
    (h₂ : ¬q.C (M3 a b d)) (h₃ : ¬q.C (M3 a b c)) : False := by
  let S := sel q.f (M4 a b c d)
  have n : S.card = 4 := (q.uniq.card _).trans sz
  obtain ⟨T,sub,t,cut⟩ := q.cover S n
  have card : (S \ T).card = 1 := by rw [card_sdiff_of_subset sub,n,t]
  obtain ⟨x,hx⟩ := card_eq_one.mp card
  obtain ⟨mem,miss⟩ := mem_sdiff.mp (show x ∈ S \ T by rw [hx];simp)
  have eq : S = {q.f a,q.f b,q.f c,q.f d} := q.s4 ha hb hc hd
  have forced (B : ℕ) (u : ¬ q.C B) (v : T ⊆ sel q.f B) (p : weight B 11 ≤ 3) : False := by
    have l : T = sel q.f B := eq_of_subset_of_card_le v (by rw [q.uniq.card,t];exact p)
    rw [l] at cut
    exact u cut
  rw [eq] at sub mem
  simp only [mem_insert,mem_singleton] at mem
  rcases mem with rfl|rfl|rfl|rfl
  · apply forced _ h₀
    · rw [q.s3 hb hc hd]
      intro y hy
      have k := sub hy
      have ne : y ≠ q.f a := by rintro rfl;exact miss hy
      simp only [mem_insert,mem_singleton] at k ⊢
      tauto
    rw [← q.uniq.card,q.s3 hb hc hd]
    exact (card_insert_le _ _).trans (Nat.succ_le_succ ((card_insert_le _ _).trans (by simp)))
  · apply forced _ h₁
    · rw [q.s3 ha hc hd]
      intro y hy
      have k := sub hy
      have ne : y ≠ q.f b := by rintro rfl;exact miss hy
      simp only [mem_insert,mem_singleton] at k ⊢
      tauto
    rw [← q.uniq.card,q.s3 ha hc hd]
    exact (card_insert_le _ _).trans (Nat.succ_le_succ ((card_insert_le _ _).trans (by simp)))
  · apply forced _ h₂
    · rw [q.s3 ha hb hd]
      intro y hy
      have k := sub hy
      have ne : y ≠ q.f c := by rintro rfl;exact miss hy
      simp only [mem_insert,mem_singleton] at k ⊢
      tauto
    rw [← q.uniq.card,q.s3 ha hb hd]
    exact (card_insert_le _ _).trans (Nat.succ_le_succ ((card_insert_le _ _).trans (by simp)))
  · apply forced _ h₃
    · rw [q.s3 ha hb hc]
      intro y hy
      have k := sub hy
      have ne : y ≠ q.f d := by rintro rfl;exact miss hy
      simp only [mem_insert,mem_singleton] at k ⊢
      tauto
    rw [← q.uniq.card,q.s3 ha hb hc]
    exact (card_insert_le _ _).trans (Nat.succ_le_succ ((card_insert_le _ _).trans (by simp)))

theorem Board.no_isolated (q : Board m W n) (a b c : ℕ)
    (ha : a < 11) (hb : b < 11) (hc : c < 11) (size : weight (M3 a b c) 11 = 3)
    (u : q.C (M3 a b c)) (h₁ : ¬q.F (M2 a b)) (h₂ : ¬q.F (M2 a c)) : False := by
  have k := q.s3 ha hb hc
  obtain ⟨y,h,n,e⟩ := Cut.neighbor u q.hull ((q.uniq.card _).trans size)
    (x:=q.f a) (by rw [k];simp)
  rw [k] at h
  simp only [mem_insert,mem_singleton] at h
  rcases h.resolve_left n with rfl|rfl
  · apply h₁;unfold F;rwa [q.s2 ha hb]
  apply h₂;unfold F;rwa [q.s2 ha hc]

theorem Board.face_three (q : Board m W n) (a b c : ℕ)
    (ha : a < 11) (hb : b < 11) (hc : c < 11)
    (u : q.C (M3 a b c)) (h₁ : q.F (M2 a b)) (h₂ : q.F (M2 a c))
    (h₃ : q.F (M2 b c)) : q.F (M3 a b c) := by
  apply Cut.all_faces u
  unfold F at h₁ h₂ h₃
  rw [q.s2 ha hb] at h₁
  rw [q.s2 ha hc] at h₂
  rw [q.s2 hb hc] at h₃
  rw [q.s3 ha hb hc]
  intro i hi
  simp only [mem_insert,mem_singleton] at hi
  rcases hi with rfl|rfl|rfl
  · apply Face.sub h₃ q.hull ((card_insert_le _ _).trans (by simp))
    intro x hx; simp only [mem_erase,mem_insert,mem_singleton] at hx ⊢;tauto
  · apply Face.sub h₂ q.hull ((card_insert_le _ _).trans (by simp))
    intro x hx; simp only [mem_erase,mem_insert,mem_singleton] at hx ⊢;tauto
  apply Face.sub h₁ q.hull ((card_insert_le _ _).trans (by simp))
  intro x hx; simp only [mem_erase,mem_insert,mem_singleton] at hx ⊢;tauto

end
end EpsNets3D.Transversals.Eleven
