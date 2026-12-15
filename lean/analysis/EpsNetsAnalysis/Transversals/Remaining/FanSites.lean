module

public import EpsNetsAnalysis.Transversals.Remaining.JointBill

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

abbrev Fan (I : Type) := I × Graph I
variable {I : Type} {K A : Finset (Fan I)} {d : Task I} {v : I} {x y : Fan I}

def sites (x : Fan I) := vertices x.2
def arms (K : Finset (Fan I)) := K.biUnion Prod.snd

def Task.fan (d : Task I) (x : Fan I) :=
  d.row x.1 x.2 ∧ x.2.card = 5 ∧ d.r x.1 = 4

theorem Task.fan_edges (h : d.fan x) : x.2 ⊆ d.U :=
  h.1.1.trans (inc_sub _ _)

theorem Task.center (h : d.fan x) : x.1 ∈ sites x := by
  obtain ⟨e,m⟩ := card_pos.mp (show 0 < x.2.card by rw [h.2.1];decide)
  exact into m (inc.mp (h.1.1 m)).2

theorem Task.scope (h : d.fan x) : (sites x).card ≤ 6 := by
  let F := fun e : Finset I => e.erase x.1
  have t : sites x ⊆ insert x.1 (x.2.biUnion F) := by
    intro v mv
    obtain ⟨e,m,q⟩ := verts.mp mv
    by_cases u : v=x.1
    · rw [u];exact mem_insert_self _ _
    exact mem_insert_of_mem (mem_biUnion.mpr ⟨e,m,mem_erase.mpr ⟨u,q⟩⟩)
  have l := card_biUnion_le_card_mul x.2 F 1 (fun e m => by
    unfold F
    rw [card_erase_of_mem (inc.mp (h.1.1 m)).2,d.simple e (fan_edges h m)])
  rw [h.2.1] at l
  exact (card_le_card t).trans ((card_insert_le _ _).trans (by omega))

theorem arms_mono (h : A ⊆ K) : arms A ⊆ arms K := by
  intro e m
  obtain ⟨a,u,r⟩ := mem_biUnion.mp m
  exact mem_biUnion.mpr ⟨a,h u,r⟩

theorem arm_sub (m : x ∈ K) : x.2 ⊆ arms K := fun _ q => mem_biUnion.mpr ⟨x,m,q⟩

theorem arms_inc (K : Finset (Fan I)) (v : I) :
    incident (arms K) v = incident (arms (meeting sites K v)) v := by
  apply Subset.antisymm _ (inc_mono (arms_mono (filter_subset _ _)) _)
  intro e m
  obtain ⟨u,q⟩ := inc.mp m
  obtain ⟨a,b,l⟩ := mem_biUnion.mp u
  exact inc.mpr ⟨arm_sub (mem_filter.mpr ⟨b,into l q⟩) l,q⟩

-- 要么是叶端并有最小局部延拓，要么是中心且仅有一颗星接触。
def Task.rule (d : Task I) (v : I) (A : Finset (Fan I)) :=
  ((∀ x ∈ A, x.1 ≠ v) ∧ d.extend v (incident (arms A) v) (d.r v)) ∨
  ∃ x, A = {x} ∧ x.1 = v

def Task.legal (d : Task I) (K : Finset (Fan I)) :=
  (∀ x ∈ K, d.fan x) ∧ ∀ v, d.rule v (meeting sites K v)

theorem Task.nil_rule (d : Task I) (v : I) : d.rule v ∅ := by
  refine .inl ⟨by simp,?_⟩
  rw [inc_empty (by simp [arms,vertices])]
  exact d.empty_row _

theorem Task.nil_legal (d : Task I) : d.legal ∅ := by
  refine ⟨by simp,fun v => ?_⟩
  simpa [meeting] using d.nil_rule v

theorem Task.reduce (h : d.rule v K) (s : A ⊆ K) : d.rule v A := by
  rcases h with ⟨n,e⟩|⟨x,rfl,t⟩
  · exact Or.inl ⟨fun a u => n a (s u),smaller e (inc_mono (arms_mono s) _)⟩
  rcases A.eq_empty_or_nonempty with z|⟨a,u⟩
  · rw [z]; exact d.nil_rule v
  exact Or.inr ⟨x,Subset.antisymm s (singleton_subset_iff.mpr ((mem_singleton.mp (s u)) ▸ u)),t⟩

end
end EpsNets3D.Transversals.Stars
