module

public import EpsNetsAnalysis.Transversals.Remaining.TimeCap
public import EpsNetsAnalysis.Transversals.Remaining.Representatives
public import EpsNetsAnalysis.Transversals.Grid.Joint

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Shallow Prob Real
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {P : I → Site} {H : Finset (Finset I)}
  {R : ℝ} {S : Finset ℝ} {s : ℕ}

def cluster (H : Finset (Finset I)) (B : Finset I) :=
  H.filter (fun T => B.card ≤ 12*(T ∩ B).card)

theorem assemble (g : ∀ B ∈ H, ∃ r ∈ S, Shape P r B)
    (B : Finset I) (u : B ∈ H) (pos : B.Nonempty) :
    ∃ C : Block I, C.base = B ∧ C.family = cluster H B := by
  have ne : (cluster H B).Nonempty := by
    exact ⟨B,mem_filter.mpr ⟨u,by rw [inter_self]; omega⟩⟩
  have gt (T) (m : T ∈ cluster H B) : Strict (features P) T := by
    obtain ⟨_,_,t⟩ := g T (mem_filter.mp m).1
    exact linearize t
  have ms (T) (m : T ∈ cluster H B) : 1/12 ≤ mass (localLaw B pos) T := by
    have b : 0 < (B.card:ℝ) := by exact_mod_cast card_pos.mpr pos
    rw [local_mass,le_div_iff₀ b]
    have l : (B.card:ℝ) ≤ 12*(T ∩ B).card := by exact_mod_cast (mem_filter.mp m).2
    linarith
  exact ⟨⟨B,cluster H B,pos,local_sample _ ne gt ms⟩,rfl,rfl⟩

theorem by_count (n : 0 < Fintype.card I) (rr : 1 ≤ R) (ss : 1 ≤ s)
    (sc : S.card ≤ s) (heavy : ∀ B ∈ H, (Fintype.card I:ℝ)/R ≤ B.card)
    (g : ∀ B ∈ H, ∃ r ∈ S, Shape P r B) :
    ∃ U : Finset I, (U.card:ℝ) ≤ coefficient * (R*(1+log s)) ∧
      ∀ T ∈ H, ∃ i ∈ U, i ∈ T := by
  have rp : 0 < R := by linarith
  have nn : 0 < (Fintype.card I:ℝ) := by exact_mod_cast n
  obtain ⟨A,sub,cls,few⟩ := compress n rp heavy g
  have ne (j : A) : j.val.Nonempty :=
    card_pos.mp (Nat.cast_pos (α:=ℝ) |>.mp ((div_pos nn rp).trans_le (heavy _ (sub j.property))))
  choose C base fam using fun j : A => assemble g _ (sub j.property) (ne j)
  have large : Heavy C R := by intro j; rw [base]; exact heavy _ (sub j.property)
  have size : (Fintype.card A:ℝ) ≤ 2*s*R := by
    rw [Fintype.card_coe]
    exact few.trans (mul_le_mul_of_nonneg_right
      (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr sc) (by norm_num)) rp.le)
  obtain ⟨U,l,hit⟩ := round_net C rr (by exact_mod_cast ss : 1 ≤ (s:ℝ)) n large size
  refine ⟨U,l,?_⟩
  intro T m
  obtain ⟨B,u,k⟩ := cls T m
  apply hit ⟨B,u⟩
  rw [fam]
  exact mem_filter.mpr ⟨m,k⟩

theorem by_min (n : 0 < Fintype.card I) (rr : 1 ≤ R) (ss : 1 ≤ s)
    (sc : S.card ≤ s) (heavy : ∀ B ∈ H, (Fintype.card I:ℝ)/R ≤ B.card)
    (g : ∀ B ∈ H, ∃ r ∈ S, Shape P r B) :
    ∃ U : Finset I, (U.card:ℝ) ≤ coefficient * (R*(1+log (min (s:ℝ) R))) ∧
      ∀ T ∈ H, ∃ i ∈ U, i ∈ T := by
  rcases le_total (s:ℝ) R with a|a
  · rw [min_eq_left a]
    exact by_count n rr ss sc heavy g
  rw [min_eq_right a]
  have nn : 0 < (Fintype.card I:ℝ) := by exact_mod_cast n
  have p : (univ : Finset I).Nonempty := card_pos.mp (by rwa [card_univ])
  obtain ⟨U,_,small,hit⟩ := Shallow.strong (d:=4) (by decide) rr (localLaw univ p) (features P)
  have l := log_nonneg rr
  have rp : 0 < R := by linarith
  refine ⟨U,small.trans ((Grid.upper_4 rr).trans
    (mul_le_mul_of_nonneg_right big (by positivity))),?_⟩
  intro T m
  obtain ⟨_,_,t⟩ := g T m
  apply hit T (linearize t)
  rw [local_mass,inter_univ,card_univ,le_div_iff₀ nn,one_div,inv_mul_eq_div]
  exact heavy _ m

theorem palette_upper (P : Finset Site) (p : P.Nonempty)
    (rr : 1 ≤ R) (ss : 1 ≤ s) (sc : S.card ≤ s) :
    ∃ U : Finset Site, StrongNetAtLeast (contains (S:=S)) (1/R) P U ∧
      (U.card:ℝ) ≤ coefficient * (R*(1+log (min (s:ℝ) R))) := by
  let v : P → Site := Subtype.val
  let H := univ.filter fun T : Finset P =>
    (Fintype.card P:ℝ)/R ≤ T.card ∧ ∃ r ∈ S, Shape v r T
  have n : 0 < Fintype.card P := by rw [Fintype.card_coe]; exact card_pos.mpr p
  obtain ⟨U,l,hit⟩ := by_min (P:=v) (H:=H) n rr ss sc
    (fun _ m => (mem_filter.mp m).2.1) (fun _ m => (mem_filter.mp m).2.2)
  refine ⟨U.image v,⟨?_,?_⟩,(Nat.cast_le.mpr card_image_le).trans l⟩
  · intro x m
    obtain ⟨i,_,rfl⟩ := mem_image.mp m
    exact i.property
  intro Q bigT
  have eq : (traced v Q).image v = P.filter (contains Q) := by
    ext x
    simp [traced,v,and_comm]
  rw [← eq,card_image_of_injective _ Subtype.val_injective,one_div,inv_mul_eq_div] at bigT
  have m : traced v Q ∈ H := mem_filter.mpr ⟨mem_univ _,by
    rw [Fintype.card_coe]
    exact ⟨bigT,_,Q.1.property,shape _ Q⟩⟩
  obtain ⟨i,u,k⟩ := hit _ m
  exact ⟨v i,mem_image_of_mem _ u,(mem_filter.mp k).2⟩

end
end EpsNets3D.Transversals.Ratios
