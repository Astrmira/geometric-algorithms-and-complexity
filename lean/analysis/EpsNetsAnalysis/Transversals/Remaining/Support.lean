module

public import EpsNetsAnalysis.Transversals.Remaining.Visible

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Diagram
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J] {D : Frame J} {T : J → Finset I}

def neighbors (D : Frame J) (i : J) := univ.filter (fun j => D.edge i j)

theorem degrees (D : Frame J) :
    ∑ j, (neighbors D j).card ≤ 6*Fintype.card J := by
  have s := D.both_le
  rw [card_filter,Fintype.sum_prod_type] at s
  simpa only [neighbors,card_filter] using s

def winners (D : Frame J) (X Y : I → ℝ) (T : J → Finset I) (j : J) :=
  (T j).filter (fun i => D.Top j (X i) (Y i))

theorem win_total {X Y : I → ℝ}
    (unique : ∀ i, Function.Injective (fun j => D.score j (X i) (Y i))) :
    ∑ j, (winners D X Y T j).card ≤ Fintype.card I := by
  have diff : (↑(univ : Finset J) : Set J).PairwiseDisjoint (winners D X Y T) := by
    intro j _ k _ n
    apply disjoint_left.mpr
    intro i a b
    have u := (mem_filter.mp a).2
    have v := (mem_filter.mp b).2
    exact n (unique i (le_antisymm (v j) (u k)))
  rw [← card_biUnion diff]
  exact card_le_univ _

omit [Fintype I] in
theorem work {X Y h : I → ℝ} (sig : realizes T h (fun i j => D.score j (X i) (Y i)))
    (v : D.visible) (s : Sparse T) (j : J) :
    12 * (T j).card ≤ 12 * (winners D X Y T j).card + (neighbors D j).card * (T j).card := by
  let N := neighbors D j
  let A := fun k => T j ∩ T k
  have sub : T j ⊆ winners D X Y T j ∪ N.biUnion A := by
    intro i m
    by_cases top : D.Top j (X i) (Y i)
    · exact mem_union_left _ (mem_filter.mpr ⟨m,top⟩)
    unfold Frame.Top at top
    push Not at top
    obtain ⟨l,ll⟩ := top
    obtain ⟨x,y,r⟩ := v j
    obtain ⟨k,e,u⟩ := Frame.improve v r ll
    have mk : i ∈ T k := by
      by_contra out
      have a := sig i j
      have b := sig i k
      simp only [m,out,↓reduceIte] at a b
      exact u.not_ge (b.trans a).le
    exact mem_union_right _ (mem_biUnion.mpr
      ⟨k,mem_filter.mpr ⟨mem_univ _,e⟩,mem_inter.mpr ⟨m,mk⟩⟩)
  have pay : 12*(N.biUnion A).card ≤ N.card*(T j).card := by
    apply (Nat.mul_le_mul_left _ card_biUnion_le).trans
    rw [mul_sum,← smul_eq_mul,← sum_const]
    apply sum_le_sum
    intro k mk
    exact s j k (mem_filter.mp mk).2.1
  have p := (card_le_card sub).trans (card_union_le ..)
  unfold N at *
  omega

-- 允许各迹大小相差任意倍数。度数超过十二的项直接由非负性支付。
private theorem truncate {n d s k : ℝ} (h : 12*n ≤ 12*s+d*n) (l : k ≤ n)
    (a : 0 ≤ k) (b : 0 ≤ s) :
    12*k ≤ 12*s+d*k := by
  by_cases p : d ≤ 12
  · linarith only [h,mul_nonneg (sub_nonneg.mpr p) (sub_nonneg.mpr l)]
  · linarith only [b,mul_nonneg (sub_nonneg.mpr (not_le.mp p).le) a]

theorem packed {X Y h : I → ℝ} {p q c : J → ℝ} {k : ℝ}
    (s : Sparse T) (sig : realizes T h (affine X Y p q c))
    (positive : 0 < k) (large : ∀ j, k ≤ (T j).card) :
    k*Fintype.card J ≤ 2*(Fintype.card I : ℝ) := by
  obtain ⟨D,v,u⟩ := perturb sig
  have pos (j) : (T j).Nonempty := card_pos.mp (by exact_mod_cast positive.trans_le (large j))
  have see := visible v pos s
  let w := winners D X Y T
  have loc (j : J) (_ : j ∈ univ) :
      12*k ≤ 12*((w j).card:ℝ) + ((neighbors D j).card:ℝ)*k := by
    apply truncate _ (large j) positive.le (Nat.cast_nonneg _)
    exact_mod_cast work v see s j
  have a := sum_le_sum loc
  rw [sum_const,card_univ,nsmul_eq_mul,sum_add_distrib,← mul_sum,← sum_mul] at a
  have t : ∑ j, ((w j).card:ℝ) ≤ Fintype.card I := by
    exact_mod_cast win_total (T:=T) u
  have d : ∑ j, ((neighbors D j).card:ℝ) ≤ 6*(Fintype.card J:ℝ) := by
    exact_mod_cast degrees D
  linarith only [t,a,mul_le_mul_of_nonneg_right d positive.le]

end
end EpsNets3D.Transversals.Ratios
