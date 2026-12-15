module

public import EpsNetsAnalysis.Transversals.Proof17.TileWeight

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A] [Fintype B] [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

theorem Chart.balance (C : Chart G θ) (c : B → K) (M : Multiset A) (r : Fin d) :
    (∑ x, θ r x * C.weight c (M+{x})) = C.weight c M * C.value r := by
  unfold Chart.weight
  simp_rw [mul_sum]
  rw [sum_comm,sum_mul]
  refine sum_congr rfl fun i _ => ?_
  rw [← C.coeff i,mul_sum]
  refine sum_congr rfl fun x _ => ?_
  simp only [mono,Multiset.map_add,Multiset.prod_add,Multiset.map_singleton,Multiset.prod_singleton]
  ring

theorem Chart.stress (C : Chart G θ) (c : B → K)
    (q : ∀ M : Multiset A, M.card+1 = k → C.weight c M = 0) :
    Stress G θ k (C.weight c) := by
  constructor
  · intro M _ nz
    by_contra h
    refine nz (sum_eq_zero fun i _ => ?_)
    exact mul_eq_zero_of_right _ (Classical.byContradiction fun n => h ⟨i,(C.domain i M).mp n⟩)
  intro M n r
  rw [C.balance,q M n,zero_mul]

theorem Chart.top (C : Chart G θ) (f : FreeCols θ) (c : B → K)
    (h : ∀ j, C.weight c (G.lower j).val = if (G.lower j).card = d then 1 else 0) :
    Stress G θ d (C.weight c) := by
  have a (k) (u : k < d) : ∀ M : Multiset A, M.card = k → C.weight c M = 0 := by
    induction k with
    | zero =>
      apply detect f (C.stress c (fun M n => by omega))
      intro i n
      rw [h,ite_eq_right (by omega)]
    | succ k ih =>
      apply detect f (C.stress c (fun M n => ih (by omega) M (by omega)))
      intro i n
      rw [h,ite_eq_right (by omega)]
  exact C.stress c fun M n => a _ (by omega) M rfl

omit [Fintype B] in
/-- 从余维一的平衡关系把非零性传到相邻块。 -/
theorem Stress.pass (c : FreeCols θ) (h : Stress G θ d V) (i j : B)
    (a : A) (m : a ∈ G.tile i) (e : j ≠ i) (t : (G.tile i).erase a ⊆ G.tile j)
    (nz : V (G.tile j).val ≠ 0) : V (G.tile i).val ≠ 0 := by
  intro z
  let S := (G.tile i).erase a
  have sn : S.card+1 = d := (card_erase_add_one m).trans (G.size i)
  have f (D : Finset A) (n : D.card=d) (l : S ⊆ D) :
      ∃ b, D.val = S.val + {b} := by
    obtain ⟨b,u,o⟩ := exists_mem_notMem_of_card_lt_card (show S.card < D.card by omega)
    have q := eq_of_subset_of_card_le (insert_subset u l) (by rw [card_insert_of_notMem o];omega)
    refine ⟨b,?_⟩
    rw [← q,insert_val_of_notMem o,add_comm,Multiset.singleton_add]
  have out (b) (o : b ∉ G.tile j) : V (S.val+{b}) = 0 := by
    by_contra v
    obtain ⟨p,l⟩ := h.face _ (by rw [Multiset.card_add,Multiset.card_singleton];exact sn) v
    rw [Multiset.toFinset_add,val_toFinset,Multiset.toFinset_singleton] at l
    have b' := l (mem_union_right S (mem_singleton_self _))
    have sp := subset_union_left.trans l
    by_cases pi : p = i
    · subst p
      have ba : b = a := Classical.byContradiction fun r => o (t (mem_erase.mpr ⟨r,b'⟩))
      rw [ba,add_comm,Multiset.singleton_add,show a ::ₘ S.val = (G.tile i).val by
        unfold S;rw [erase_val,Multiset.cons_erase (by simpa only [mem_val] using m)]] at v
      exact v z
    have eq := (G.next i a m).unique ⟨pi,sp⟩ ⟨e,t⟩
    exact o (eq ▸ b')
  obtain ⟨b,r⟩ := f _ (G.size j) t
  rw [r] at nz
  exact nz (c _ (G.size j) (fun b => V (S.val+{b})) out (h.balance _ sn) b)

theorem Chart.volume (C : Chart G θ) (f : FreeCols θ) :
    ∃ V, Stress G θ d V ∧ ∀ i, V (G.tile i).val ≠ 0 := by
  obtain ⟨c,h⟩ := C.choose
  have s := C.top f c h
  refine ⟨_,s,fun j e => ?_⟩
  obtain ⟨i,w,l⟩ := exists_max_image (univ.filter fun i => C.weight c (G.tile i).val = 0)
    G.height ⟨j,mem_filter.mpr ⟨mem_univ _,e⟩⟩
  have z := (mem_filter.mp w).2
  have nt : (G.lower i).card ≠ d := by
    intro n
    have q := h i
    rw [ite_eq_left n,G.last_eq n,z] at q
    exact zero_ne_one q
  have a := G.upper_size i
  obtain ⟨x,u⟩ := card_pos.mp (show 0 < (G.upper i).card by omega)
  obtain ⟨m,b⟩ := mem_sdiff.mp u
  obtain ⟨k,⟨n,q⟩,_⟩ := G.next i x m
  have r := (G.rises m n q).2 b
  exact s.pass f i k x m n q (fun y => r.not_ge (l k (mem_filter.mpr ⟨mem_univ _,y⟩))) z

end
end EpsNets3D.Transversals.Records.Stair
