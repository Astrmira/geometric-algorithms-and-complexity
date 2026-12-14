module

public import EpsNetsAnalysis.Transversals.LiftFive.Large

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}

variable [Fintype I] {s u : Finset I} {P : I → V} {p q r : I} {v : V}


omit [Fintype I] in
theorem same_line (a : CommonLine X Y s) (b : CommonLine X Y u)
    (e : Function.Injective X) (m : p ∈ s) (n : q ∈ s) (l : p ∈ u) (o : q ∈ u)
    (d : p ≠ q) : s=u := by
  obtain ⟨r,t,g⟩ := a
  obtain ⟨j,w,f⟩ := b
  have h := ((g p).mp m).symm.trans ((f p).mp l)
  have k := ((g q).mp n).symm.trans ((f q).mp o)
  have z := (mul_eq_zero.mp (show (X p-X q)*(r-j)=0 by linarith only [h,k])).resolve_left
    (sub_ne_zero.mpr (e.ne d))
  have y := sub_eq_zero.mp z
  have i : t=w := by rw [y] at h;exact add_left_cancel h
  ext x
  rw [g,f,y,i]

theorem Frame.full (c : Frame X Y P k δ) (e : ∀ i,P i ⬝ᵥ v=0) : v=0 := by
  by_contra n
  obtain ⟨_,a,b,_⟩ := c.zeros (s:=univ) (by rw [card_univ];exact c.large.trans c.many.le)
    n (fun i _ => e i)
  exact c.many.not_ge (by rw [← card_univ,← b];exact card_le_card a)

theorem Frame.unique (c : Frame X Y P k δ) (l : CommonLine X Y u) (b : u.card=k)
    (a : s ⊆ u) (g : 5 ≤ s.card) (p : ∀ i ∈ s,P i ⬝ᵥ v=0)
    {w : V} (t : Contact P u w) : ∃ r : ℝ,v=r • w := by
  have m : ¬ (univ : Finset I) ⊆ u := by
    intro d
    have z := card_le_card d
    rw [card_univ,b] at z
    exact c.many.not_ge z
  obtain ⟨j,_,x⟩ := not_subset.mp m
  have y : P j ⬝ᵥ w ≠ 0 := mt (t j).2.mp x
  let r := (P j ⬝ᵥ v)/(P j ⬝ᵥ w)
  refine ⟨r,sub_eq_zero.mp ?_⟩
  by_contra h
  have d : 6 ≤ (insert j s).card := by
    rw [card_insert_of_notMem (show j ∉ s from fun v => x (a v))];omega
  have z : ∀ i ∈ insert j s,P i ⬝ᵥ (v-r • w)=0 := by
    intro i e
    rw [dotProduct_sub,dotProduct_smul,smul_eq_mul]
    rcases mem_insert.mp e with rfl|e
    · exact sub_eq_zero.mpr (div_mul_cancel₀ _ y).symm
    rw [p i e,(t i).2.mpr (a e),mul_zero,sub_zero]
  obtain ⟨u',a',_,l'⟩ := c.zeros d h z
  obtain ⟨i,k,g,f,e⟩ := one_lt_card_iff.mp (show 1 < s.card by omega)
  have eq := same_line l l' c.inj (a g) (a f) (a' (mem_insert_of_mem g))
    (a' (mem_insert_of_mem f)) e
  exact x (eq.symm ▸ a' (mem_insert_self _ _))

theorem Frame.classify (c : Frame X Y P k δ) (h : 6 ≤ s.card) (n : v ≠ 0)
    (t : Contact P s v) : s.card=k ∧ CommonLine X Y s := by
  obtain ⟨u,a,b,l⟩ := c.zeros h n fun i e => (t i).2.mpr e
  obtain ⟨w,_,m⟩ := c.support u l
  obtain ⟨r,rfl⟩ := c.unique l b a (by omega) (fun i e => (t i).2.mpr e) m
  have z : s=u := Subset.antisymm a fun i e => (t i).2.mp
    (by rw [dotProduct_smul,(m i).2.mpr e,smul_zero])
  exact z.symm ▸ And.intro b l

end
end EpsNets3D.Transversals.LiftFive
