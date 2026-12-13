module

public import EpsNetsAnalysis.TwoB.OrderSuffix

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] {I S : Finset V} {U B : V → X → Prop}
  {t D L : ℕ} {z : X → ℝ} {e i j : V} {a b : X}

variable {G : V → Finset X} [Fintype V]

def repairCost (L : ℕ) := 4 + L + 2*localCost L

def Common (B : V → X → Prop) (z : X → ℝ) (t D : ℕ) (e i : V) :=
  128*t ≤ D*(col (coreRows B z t) e ∩ col (coreRows B z t) i).card

/-- 两侧分别使用线性的局部修补。所有近邻按原先的列交量定义。 -/
theorem Strip.repair (s : Strip U B I z t) (h : 0 < t) (he : e ∈ I)
    (size : (col U e).card ≤ 2*(128*t)) (g : SampleBound.Growth U 8)
    (near : Near U G I t L) (d : 0 < D) :
    ∃ T, G e ⊆ T ∧ T.card ≤ repairCost L * D ∧
      ∀ i ∈ I, Common B z t D e i → Meets U i T := by
  have ht : 0 < 128*t := by omega
  have ne : (col B e).Nonempty := card_pos.mp (by have := s.mass _ he; omega)
  obtain ⟨a,ha,lo⟩ := exists_min_image _ z ne
  obtain ⟨b,hb,hi⟩ := exists_max_image _ z ne
  have sz := (card_le_card (s.sub_col he)).trans size
  obtain ⟨M,sub,cost,good⟩ := grid (col B e) z ht D
  let H := G e ∪ insert a (insert b M)
  let right := I.filter (fun i => Common B z t D e i ∧ farRight B z t b i)
  let left := I.filter (fun i => Common B z t D e i ∧ farRight B (reflected z) t a i)
  obtain ⟨R,r,v⟩ := s.side h he (fun _ p => hi _ (in_col.mpr p)) sz g near d
    (show right ⊆ I from filter_subset _ _) (fun _ p => (mem_filter.mp p).2.2)
    (fun _ p => (mem_filter.mp p).2.1)
  obtain ⟨T,l,w⟩ := s.flip.side (b := a) h he (fun _ p => neg_le_neg (lo _ (in_col.mpr p)))
    sz g near d (show left ⊆ I from filter_subset _ _) (fun _ p => (mem_filter.mp p).2.2)
    (fun _ p => by rw [core_flip]; exact (mem_filter.mp p).2.1)
  have gh : G e ⊆ H := subset_union_left
  refine ⟨H ∪ (R ∪ T),Subset.trans gh subset_union_left,?_,?_⟩
  · have m : M.card ≤ 2*D := by
      apply le_of_mul_le_mul_right _ ht
      exact cost.trans ((Nat.mul_le_mul_left _ sz).trans_eq (by ring))
    have c : H.card ≤ L+2+2*D := by
      have x := card_insert_le b M
      have y := card_insert_le a (insert b M)
      have p := (card_union_le (G e) (insert a (insert b M)))
      have := near.size _ he
      unfold H
      omega
    apply (card_union_le _ _).trans
    apply (Nat.add_le_add c ((card_union_le _ _).trans (Nat.add_le_add v w))).trans
    unfold repairCost
    linarith only [d,Nat.mul_le_mul_left L d]
  intro i p common
  by_cases m : Meets U i H
  · exact meets_in subset_union_left m
  have miss (x) (hx : x ∈ H) : ¬ U i x := fun y => m ⟨x,hx,y⟩
  have oa := miss a (mem_union_right _ (mem_insert_self _ _))
  have ob := miss b (mem_union_right _ (mem_insert_of_mem (mem_insert_self _ _)))
  have o : (col U i ∩ col U e).card < t := by
    by_contra! u
    exact m (meets_in gh (near.hit e he i p (by rwa [inter_comm])))
  have n : e ≠ i := fun r => oa (r ▸ s.sub _ he _ (in_col.mp ha))
  let W := col (coreRows B z t) e ∩ col (coreRows B z t) i
  have sub' : W ⊆ col B e := fun _ x => (in_col.mp (mem_inter.mp x).1).1
  obtain ⟨y,hy,u,hu,q,hq,xu,xq⟩ := good W sub' common
  have oy := miss y (mem_union_right _ (mem_insert_of_mem (mem_insert_of_mem hy)))
  rcases s.extend he p n (in_col.mp ha) (in_col.mp hb) oa ob o
      (in_col.mp (mem_inter.mp hu).2) (in_col.mp (mem_inter.mp hq).2)
      (in_col.mp (sub hy)) oy xu xq with f|f
  · exact meets_in (Subset.trans subset_union_left subset_union_right)
      (r i (mem_filter.mpr ⟨p,common,f⟩))
  · exact meets_in (Subset.trans subset_union_right subset_union_right)
      (l i (mem_filter.mpr ⟨p,common,f⟩))

end
end EpsNets3D.TwoB.Upper
