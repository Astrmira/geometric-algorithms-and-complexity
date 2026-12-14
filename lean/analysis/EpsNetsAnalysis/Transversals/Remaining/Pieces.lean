module

public import EpsNetsAnalysis.Transversals.Remaining.Columns
public import EpsNetsAnalysis.Transversals.Remaining.Links

@[expose] public section
namespace EpsNets3D.Transversals.Packed
open Window

-- 锚点固定后，每个球只保存其余两个站点的索引。
def sides (t : ℕ) := (t%256,(t >>> 8)%256)

theorem certify {x : ℕ} {rs : List ℕ} {A : Finset Point} (h : Hits band A)
    (hv : rs.all (fun t => shortCheck x (decode t)) = true) :
    Good (vacant band A) x (links x (rs.map sides)) := by
  apply assemble
  intro r hr
  obtain ⟨t,mt,rfl⟩ := List.mem_map.mp hr
  have ht := List.all_eq_true.mp hv t mt
  rw [short_eq] at ht
  have ab : (sides t).1 < (sides t).2 ∧ (sides t).2 < 135 := by
    have ht' := ht
    simp only [check,decode,Bool.and_eq_true] at ht'
    have e := of_decide_eq_true ht'.1
    exact ⟨e.2.1,e.2.2.1⟩
  exact ⟨Nat.lt_trans ab.1 ab.2,ab.2,fun a b c => blocked clean ht h a b c⟩

def Certified (x : ℕ) (r : Link) :=
  ∀ A : Finset Point, Hits band A → Good (vacant band A) x r

theorem verified {x : ℕ} {rs : List ℕ} {r : Link}
    (hv : rs.all (fun t => shortCheck x (decode t)) = true)
    (he : links x (rs.map sides) = r) : Certified x r := by
  intro A h
  rw [← he]
  exact certify h hv

end EpsNets3D.Transversals.Packed
