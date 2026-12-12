module

public import EpsNetsAnalysis.DoublingScales

@[expose] public section

namespace EpsNets3D.Substitution
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


variable {α : Type} {P : Finset α} {T : Finset (Finset α)} {d : ℕ}

def column (d : ℕ) (D : Label → Finset α) (q : Cell) :=
  ((labels d).filter (hit d q)).biUnion D

/-- 只记录各内部节点引入的测试在实际叶集上的迹。兄弟簇叶数相等，各子树可独立选深度。 -/
inductive Internal : Finset α → Finset (Finset α) → Prop
  | leaf (x : α) : Internal {x} ∅
  | split (d m : ℕ) (D : Label → Finset α) (J : Label → Finset (Finset α))
    (hd : 1 ≤ d) (hm : 0 < m)
    (eq : ∀ r ∈ labels d, (D r).card = m)
    (dis : Set.PairwiseDisjoint (↑(labels d) : Set Label) D)
    (child : ∀ r ∈ labels d, Internal (D r) (J r)) :
    Internal ((labels d).biUnion D)
      (((cells d).image (column d D)) ∪ ((labels d).biUnion J))

theorem hits_card (d : ℕ) (q : Cell) : ((labels d).filter (hit d q)).card ≤ d+1 := by
  rw [← card_range (d+1)]
  apply card_le_card_of_injOn Prod.fst
  · exact fun _ hx => mem_range.mpr (Nat.lt_succ_of_le (mem_labels.mp (mem_filter.mp hx).1).1)
  intro x hx y hy e
  obtain ⟨l,r⟩ := (mem_filter.mp hx).2
  obtain ⟨u,v⟩ := (mem_filter.mp hy).2
  rw [e] at l r
  exact Prod.ext e (Prod.ext (by omega) (by omega))

theorem column_size {D : Label → Finset α} {m : ℕ}
    (eq : ∀ r ∈ labels d, (D r).card = m) (q : Cell) :
    (column d D q).card ≤ (d+1)*m := by
  refine card_biUnion_le.trans ?_
  rw [sum_congr (s₂ := (labels d).filter (hit d q)) (g := fun _ => m) rfl
    (fun r hr => eq r (mem_filter.mp hr).1),sum_const,smul_eq_mul]
  exact Nat.mul_le_mul_right _ (hits_card d q)

/-- 第 k 档指至少 k+1 个叶点。所有非空查询都按其整条迹来计数。 -/
def Accept (P : Finset α) (T : Finset (Finset α)) (k : ℕ) (N : Finset α) :=
  N ⊆ P ∧ ∀ S ∈ T, k < S.card → ∃ x ∈ N, x ∈ S

def demand (P : Finset α) (T : Finset (Finset α)) (k : ℕ) :=
  sInf {n : ℕ | ∃ N, Accept P T k N ∧ N.card = n}

theorem Internal.valid (h : Internal P T) : ∀ S ∈ T, S ⊆ P := by
  induction h with
  | leaf => simp
  | split d m D J hd hm eq dis child ih =>
    intro S hS x hx
    rcases mem_union.mp hS with s|s
    · obtain ⟨q,_,rfl⟩ := mem_image.mp s
      obtain ⟨r,hr,t⟩ := mem_biUnion.mp hx
      exact mem_biUnion.mpr ⟨r,(mem_filter.mp hr).1,t⟩
    obtain ⟨r,hr,t⟩ := mem_biUnion.mp s
    exact mem_biUnion.mpr ⟨r,hr,ih r hr _ t hx⟩

theorem Internal.best (h : Internal P T) (k : ℕ) :
    ∃ N, Accept P T k N ∧ N.card = demand P T k := by
  apply Nat.sInf_mem (s := {n : ℕ | ∃ N, Accept P T k N ∧ N.card = n})
  refine ⟨P.card,P,⟨Subset.rfl,?_⟩,rfl⟩
  intro S hs e
  obtain ⟨x,hx⟩ := card_pos.mp (Nat.zero_lt_of_lt e)
  exact ⟨x,h.valid _ hs hx,hx⟩

theorem pay_root [Nonempty α] {m : ℕ} {D : Label → Finset α} (hm : 0 < m)
    (eq : ∀ r ∈ labels d, (D r).card = m) (k : ℕ) :
    ∃ N, Accept ((labels d).biUnion D) ((cells d).image (column d D)) k N ∧
      N.card ≤ if k < (d+1)*m then (labels d).card else 0 := by
  split
  · have ne : ∀ r ∈ labels d, ∃ x, x ∈ D r := fun r hr => card_pos.mp (by rwa [eq r hr])
    choose! f hf using ne
    refine ⟨(labels d).image f,⟨?_,?_⟩,card_image_le⟩
    · intro x hx
      obtain ⟨r,hr,rfl⟩ := mem_image.mp hx
      exact mem_biUnion.mpr ⟨r,hr,hf r hr⟩
    intro S hs e
    obtain ⟨q,_,rfl⟩ := mem_image.mp hs
    obtain ⟨x,hx⟩ := card_pos.mp (Nat.zero_lt_of_lt e)
    obtain ⟨r,hr,_⟩ := mem_biUnion.mp hx
    exact ⟨f r,mem_image_of_mem f (mem_filter.mp hr).1,
      mem_biUnion.mpr ⟨r,hr,hf r (mem_filter.mp hr).1⟩⟩
  · rename_i e
    refine ⟨∅,⟨empty_subset _,?_⟩,le_rfl⟩
    intro S hs lt
    obtain ⟨q,_,rfl⟩ := mem_image.mp hs
    exact (e (lt.trans_le (column_size eq q))).elim


theorem pay_node [Nonempty α] {m : ℕ} {D : Label → Finset α} {J : Label → Finset (Finset α)}
    (hm : 0 < m) (eq : ∀ r ∈ labels d, (D r).card = m)
    (child : ∀ r ∈ labels d, Internal (D r) (J r)) (k : ℕ) :
    demand ((labels d).biUnion D)
      (((cells d).image (column d D)) ∪ ((labels d).biUnion J)) k ≤
    (if k < (d+1)*m then (labels d).card else 0) + ∑ r ∈ labels d, demand (D r) (J r) k := by
  obtain ⟨N,hn,le⟩ := pay_root hm eq k
  choose! f hf e using fun r hr => (child r hr).best k
  let W := (labels d).biUnion f
  have hi : W.card ≤ ∑ r ∈ labels d, demand (D r) (J r) k :=
    card_biUnion_le.trans_eq (sum_congr rfl e)
  apply le_trans _ ((card_union_le N W).trans (Nat.add_le_add le hi))
  apply Nat.sInf_le (s := {n : ℕ | ∃ Z, Accept ((labels d).biUnion D)
    (((cells d).image (column d D)) ∪ ((labels d).biUnion J)) k Z ∧ Z.card = n})
  refine ⟨N ∪ W,⟨union_subset hn.1 ?_,?_⟩,rfl⟩
  · intro x hx
    obtain ⟨r,hr,hx⟩ := mem_biUnion.mp hx
    exact mem_biUnion.mpr ⟨r,hr,(hf r hr).1 hx⟩
  intro S hs l
  rcases mem_union.mp hs with a|a
  · obtain ⟨x,hx,e⟩ := hn.2 S a l
    exact ⟨x,mem_union_left _ hx,e⟩
  obtain ⟨r,hr,t⟩ := mem_biUnion.mp a
  obtain ⟨x,hx,e⟩ := (hf r hr).2 S t l
  exact ⟨x,mem_union_right _ (mem_biUnion.mpr ⟨r,hr,hx⟩),e⟩

theorem root_sum (L m d : ℕ) :
    (∑ k ∈ range L, if k < (d+1)*m then (labels d).card else 0) ≤
      (d+1)*m*(labels d).card := by
  rw [← sum_filter,sum_const,smul_eq_mul]
  apply Nat.mul_le_mul_right
  apply le_trans _ (card_range ((d+1)*m)).le
  exact card_le_card fun k hk => mem_range.mpr (mem_filter.mp hk).2

theorem log_size {d m : ℕ} (hd : 1 ≤ d) (hm : 0 < m) :
    (d+1:ℝ) + 2*lg m ≤ 2*lg ((labels d).card*m : ℝ) := by
  have h := (layer_bounds hd).1
  have hp : 0 < (labels d).card := lt_of_lt_of_le (by positivity) h
  have l := lg_mono (by positivity) (by exact_mod_cast h : (2:ℝ)^d ≤ (labels d).card)
  rw [lg_pow] at l
  have e : lg ((labels d).card*m : ℝ) = lg (labels d).card + lg m := by
    unfold lg
    rw [Real.log_mul (by positivity) (by positivity),add_div]
  rw [e]
  linarith only [l,show (1:ℝ) ≤ d by exact_mod_cast hd]

/-- 对所有整数门槛同时求和。L 可以任意大，便于对子树使用同一上限。 -/
theorem Internal.sum_bound [Nonempty α] (h : Internal P T) (L : ℕ) :
    ((∑ k ∈ range L, demand P T k : ℕ) : ℝ) ≤ 2*P.card*lg P.card := by
  induction h with
  | leaf x =>
    have e (k : ℕ) : demand {x} ∅ k = 0 :=
      Nat.eq_zero_of_le_zero (Nat.sInf_le
        (s := {n : ℕ | ∃ Z, Accept {x} ∅ k Z ∧ Z.card = n}) ⟨∅,by simp [Accept]⟩)
    simp [e,lg]
  | split d m D J hd hm eq dis child ih =>
    have u := sum_le_sum (s := range L) fun k _ => pay_node hm eq child k
    rw [sum_add_distrib,sum_comm (s := range L) (t := labels d)] at u
    have v := Nat.cast_le (α := ℝ) |>.mpr (u.trans (Nat.add_le_add_right (root_sum L m d) _))
    have a : ((labels d).biUnion D).card = (labels d).card*m := by
      rw [card_biUnion dis,sum_congr rfl eq,sum_const,smul_eq_mul]
    have w := sum_le_sum (s := labels d) (fun r hr =>
      show ((∑ k ∈ range L, demand (D r) (J r) k : ℕ) : ℝ) ≤ 2*m*lg m by
        simpa only [eq r hr] using ih r hr)
    rw [sum_const,nsmul_eq_mul] at w
    apply v.trans
    rw [a]
    push_cast at w ⊢
    linarith only [w,mul_le_mul_of_nonneg_left (log_size hd hm)
      (by positivity : 0 ≤ ((labels d).card:ℝ)*m)]

end
end EpsNets3D.Substitution
