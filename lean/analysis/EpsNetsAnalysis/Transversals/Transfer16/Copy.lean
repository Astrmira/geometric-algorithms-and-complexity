module

public import EpsNetsAnalysis.Transversals.Fusion16.Allocate

@[expose] public section

namespace EpsNets3D.Transversals.Transfer16
noncomputable section
open scoped Classical
open Finset

open Nav Fusion16
variable {I J G A B : Type} {R : I → J → Prop} {g b d : ℕ}

abbrev Item (I G J : Type) := I ⊕ (G × J)

/-- 一个组内的所有查询互相覆盖，行点之间也都可达。 -/
def copy (R : I → J → Prop) (G : Type) : Item I G J → Item I G J → Prop
  | .inl _,.inl _ => True
  | .inl i,.inr (_,j) => R i j
  | .inr _,.inl _ => False
  | .inr (k,_),.inr (l,_) => k=l

theorem liftCover [Nonempty J] {S : Finset I} (h : Cover R S) (G : Type) :
    Cover (copy R G) (S.image Sum.inl) := by
  rintro (i|⟨k,j⟩)
  · obtain ⟨j⟩ := ‹Nonempty J›
    obtain ⟨a,b,_⟩ := h j
    exact ⟨_,mem_image_of_mem Sum.inl b,trivial⟩
  obtain ⟨a,b,v⟩ := h j
  exact ⟨_,mem_image_of_mem Sum.inl b,v⟩

variable [Fintype I] [Fintype G]

theorem cost {S : Finset (Item I G J)} (h : Cover (copy R G) S) (l : opt R ≤ Fintype.card G) :
    opt R ≤ S.card := by
  let rows := univ.filter (fun i : I => Sum.inl i ∈ S)
  by_cases e : Cover R rows
  · have u : rows.image (Sum.inl : I → Item I G J) ⊆ S := by
      intro a b
      obtain ⟨i,v,rfl⟩ := mem_image.mp b
      exact (mem_filter.mp v).2
    have t := card_le_card u
    rw [card_image_of_injective _ Sum.inl_injective] at t
    exact e.opt_le.trans t
  unfold Cover at e
  push Not at e
  obtain ⟨j,b⟩ := e
  have f (k : G) : ∃ x : J, Sum.inr (k,x) ∈ S := by
    obtain ⟨i,m,p⟩ := h (.inr (k,j))
    rcases i with i|⟨a,x⟩
    · exact (b i (mem_filter.mpr ⟨mem_univ _,m⟩) p).elim
    change a=k at p
    exact ⟨x,p ▸ m⟩
  choose y fy using f
  let z (k : G) : ↥S := ⟨_,fy k⟩
  have u : Function.Injective z := by
    intro a k t
    exact congrArg Prod.fst (Sum.inr.inj (congrArg Subtype.val t))
  exact l.trans (by simpa using Fintype.card_le_of_injective z u)

variable [Fintype J]

theorem integral [Nonempty J] (p : Solvable R) (l : opt R ≤ Fintype.card G) :
    opt (copy R G) = opt R := by
  obtain ⟨S,h,k⟩ := p.attains
  have t := liftCover h G
  obtain ⟨U,w,q⟩ := t.solvable.attains
  exact le_antisymm ((t.opt_le.trans card_image_le).trans_eq k) ((cost w l).trans_eq q)

def row (w : Item I G J → ℝ) (i : I) := w (.inl i)
def charge (w : Item I G J → ℝ) (k : G) := ∑ j,w (.inr (k,j))

theorem cost_split (w : Item I G J → ℝ) :
    ∑ i,w i = (∑ i,row w i) + ∑ k,charge w k := by
  rw [Fintype.sum_sum_type,Fintype.sum_prod_type]
  rfl

theorem single (w : Item I G J → ℝ) (k : G) (j : J) :
    load (copy R G) w (.inr (k,j)) = load R (row w) j + charge w k := by
  rw [load,sum_filter,Fintype.sum_sum_type,Fintype.sum_prod_type,load,sum_filter]
  simp [copy,row,charge]
  congr 1
  rw [sum_eq_single k]
  · exact sum_congr rfl (fun _ _ => ite_eq_left rfl)
  · exact fun _ _ a => sum_eq_zero (fun _ _ => ite_eq_right a)
  · simp

theorem fractional [Nonempty J] (p : Solvable R) (l : opt R ≤ Fintype.card G) :
    lp (copy R G) = lp R := by
  obtain ⟨v,h,k⟩ := p.optimal
  let u : Item I G J → ℝ := Sum.elim v (fun _ => 0)
  have a : Lim (copy R G) u := by
    rintro (i|⟨z,j⟩)
    · rw [load,sum_filter,Fintype.sum_sum_type]
      simpa [copy,u] using h.total
    rw [single,show row u = v by rfl,show charge u z=0 by simp [charge,u],add_zero]
    exact h.hit j
  have b : ∀ i,0 ≤ u i := by rintro (i|j); exact h.lo i;exact le_rfl
  apply le_antisymm
  · simpa [cost_split,row,charge,u,k] using total_le b a
  have s := (liftCover p.all G).solvable
  obtain ⟨w,r,t⟩ := s.optimal
  rw [←t,cost_split]
  have c : 0 < Fintype.card G := p.pos.trans_le l
  let _ := Fintype.card_pos_iff.mp c
  obtain ⟨z,_,m⟩ := exists_min_image univ (charge w) univ_nonempty
  have q : 0 ≤ charge w z := sum_nonneg fun _ _ => r.lo _
  have y : lp R * charge w z ≤ ∑ k,charge w k := by
    have d := mul_le_mul_of_nonneg_right (p.lp_opt.trans (Nat.cast_le.mpr l)) q
    refine d.trans ?_
    simpa using sum_le_sum (s:=univ) m
  by_cases a : charge w z < 1
  · have e := sub_pos.mpr a
    have f : Lim R (fun i => row w i / (1-charge w z)) := by
      intro j
      rw [load,←sum_div,le_div_iff₀ e]
      have o := r.hit (.inr (z,j))
      rw [single,load] at o
      linarith only [o]
    have d := total_le (w:=fun i => row w i / (1-charge w z)) (fun i => div_nonneg (r.lo (.inl i)) e.le) f
    rw [←sum_div,le_div_iff₀ e] at d
    linarith only [d,y]
  have d := mul_le_mul_of_nonneg_left (le_of_not_gt a) (zero_le_one.trans p.one)
  have e : 0 ≤ ∑ i,row w i := sum_nonneg fun _ _ => r.lo _
  linarith only [d,e,y]

end
end EpsNets3D.Transversals.Transfer16
